import { defineConfig } from "vite";
import { resolve } from "node:path";
import { viteSingleFile } from "vite-plugin-singlefile";
import { eoxMcpAppVitePlugin } from "@eox/elements-mcp-app";

const NUMCODECS_CODEC_ID_RE =
  /[/\\]numcodecs[/\\]dist[/\\](?:blosc|lz4|zstd)\.js(?:\?|$)/;

const NUMCODECS_EMBIND_NEW_FUNCTION_RE =
  /var b = Function;[\s\S]*?return a instanceof Object \? a : c;/;

const EVAL_FREE_EMBIND_INVOKER_BODY = `
  var names = a.slice(0, -1);
  var body = String(a[a.length - 1] || "");
  var needsDestructors = body.includes("var destructors = [];");
  var hasThis = body.includes("var thisWired =");
  var returnsValue = body.includes("return ret;");
  var fnNameMatch = /function ([^\\s']+)/.exec(body);
  var fallbackName = fnNameMatch ? fnNameMatch[1] : "embindFunction";
  return function () {
    var env = {};
    for (var i = 0; i < names.length; i++) env[names[i]] = arguments[i];
    var argTypes = [];
    var argDtors = [];
    for (var j = 0; ("argType" + j) in env; j++) {
      argTypes.push(env["argType" + j]);
      argDtors.push(env["arg" + j + "Wired_dtor"] || null);
    }
    var expectedArgs = argTypes.length;
    var humanName = env.humanName || fallbackName;
    var throwBindingError = env.throwBindingError;
    var invoker = env.invoker;
    var fn = env.fn;
    var runDestructors = env.runDestructors;
    var retType = env.retType;
    var classParam = env.classParam;
    var thisDtor = env.thisWired_dtor || null;
    return function () {
      if (arguments.length !== expectedArgs) {
        throwBindingError(
          "function " +
            humanName +
            " called with " +
            arguments.length +
            " arguments, expected " +
            expectedArgs
        );
      }
      var destructors = needsDestructors ? [] : null;
      var wired = [];
      var thisWired;
      if (hasThis) {
        thisWired = classParam.toWireType(destructors, this);
        wired.push(thisWired);
      }
      var argWired = new Array(expectedArgs);
      for (var k = 0; k < expectedArgs; k++) {
        argWired[k] = argTypes[k].toWireType(destructors, arguments[k]);
        wired.push(argWired[k]);
      }
      var rv = invoker.apply(null, [fn].concat(wired));
      if (needsDestructors) {
        runDestructors(destructors);
      } else {
        if (hasThis && thisDtor) thisDtor(thisWired);
        for (var m = 0; m < expectedArgs; m++) {
          if (argDtors[m]) argDtors[m](argWired[m]);
        }
      }
      if (returnsValue) {
        return retType.fromWireType(rv);
      }
    };
  };
`;

/**
 * Vite plugin that replaces Emscripten embind's `new Function(...)` invoker generator
 * in `numcodecs` (`blosc`, `lz4`, `zstd`) with an equivalent static closure so GeoZarr
 * chunk decompression runs under strict-CSP `script-src` without `'unsafe-eval'`.
 *
 * @returns {import("vite").Plugin}
 */
export function numcodecsCspVitePlugin() {
  return {
    name: "eox-mcp-numcodecs-csp",
    transform(code, id) {
      if (!NUMCODECS_CODEC_ID_RE.test(id)) return null;
      if (!NUMCODECS_EMBIND_NEW_FUNCTION_RE.test(code)) return null;
      return code.replace(
        NUMCODECS_EMBIND_NEW_FUNCTION_RE,
        EVAL_FREE_EMBIND_INVOKER_BODY,
      );
    },
  };
}

export default defineConfig({
  root: resolve(import.meta.dirname, "ui"),
  plugins: [eoxMcpAppVitePlugin(), numcodecsCspVitePlugin(), viteSingleFile()],
  build: {
    outDir: resolve(import.meta.dirname, "dist"),
    emptyOutDir: true,
    target: "esnext",
    assetsInlineLimit: 100000000,
    rollupOptions: {
      input: resolve(import.meta.dirname, "ui/index.html"),
    },
  },
});
