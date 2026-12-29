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

const GEOTIFF_POOL_ID_RE = /[/\\]geotiff[/\\]dist-module[/\\]pool\.js(?:\?|$)/;

const CSP_SAFE_GEOTIFF_POOL_MODULE = `import { getDecoder, preferWorker } from './compression/index.js';
import create from './worker/create.js';

const defaultPoolSize = typeof navigator !== 'undefined' ? (navigator.hardwareConcurrency || 2) : 2;

class WorkerWrapper {
  constructor(worker) {
    this.worker = worker;
    this.jobIdCounter = 0;
    this.jobs = new Map();
    this.verified = false;
    this.failed = false;
    if (this.worker && typeof this.worker.addEventListener === 'function') {
      this.worker.addEventListener('message', (e) => this._onWorkerMessage(e));
      this.worker.addEventListener('error', (e) => this._onWorkerError(e));
    }
  }
  newJobId() {
    return this.jobIdCounter++;
  }
  getJobCount() {
    return this.jobs.size;
  }
  _onWorkerMessage(e) {
    const { jobId, error, ...result } = e.data || {};
    const job = this.jobs.get(jobId);
    if (!job) return;
    this.jobs.delete(jobId);
    this.verified = true;
    if (error) {
      job.reject(new Error(error));
    } else {
      job.resolve(result);
    }
  }
  _onWorkerError(e) {
    this.failed = true;
    const err =
      (e && e.error instanceof Error && e.error) ||
      new Error((e && e.message) || 'GeoTIFF Web Worker blocked or failed');
    for (const [, job] of this.jobs) {
      job.reject(err);
    }
    this.jobs.clear();
    this.terminate();
  }
  submitJob(message, transferables) {
    if (this.failed) {
      return Promise.reject(new Error('GeoTIFF Web Worker is unavailable'));
    }
    const jobId = this.newJobId();
    let resolve;
    let reject;
    const promise = new Promise((_resolve, _reject) => {
      resolve = _resolve;
      reject = _reject;
    });
    this.jobs.set(jobId, { resolve, reject });
    try {
      if (transferables) {
        this.worker.postMessage({ ...message, jobId }, transferables);
      } else {
        this.worker.postMessage({ ...message, jobId });
      }
    } catch (err) {
      this.jobs.delete(jobId);
      this.failed = true;
      reject(err);
    }
    return promise;
  }
  terminate() {
    try {
      this.worker.terminate();
    } catch {
      // Ignore worker termination errors
    }
  }
}

const finalizationRegistry =
  typeof FinalizationRegistry === 'function'
    ? new FinalizationRegistry((worker) => {
        try {
          worker.terminate();
        } catch {
          // Ignore worker termination errors
        }
      })
    : null;

class Pool {
  constructor(size = defaultPoolSize, createWorker = create) {
    this.workerWrappers = null;
    if (size) {
      const workerWrappers = [];
      try {
        for (let i = 0; i < size; i++) {
          const worker = createWorker();
          if (!worker) {
            throw new Error('GeoTIFF createWorker() returned no worker');
          }
          const wrapper = new WorkerWrapper(worker);
          workerWrappers.push(wrapper);
          if (finalizationRegistry) {
            finalizationRegistry.register(wrapper, worker, wrapper);
          }
        }
        this.workerWrappers = Promise.resolve(workerWrappers);
      } catch {
        for (const wrapper of workerWrappers) {
          wrapper.terminate();
        }
        this.workerWrappers = null;
      }
    }
  }
  bindParameters(compression, decoderParameters) {
    return {
      decode: async (buffer) => {
        if (preferWorker(compression) && this.workerWrappers) {
          const wrappers = await this.workerWrappers;
          const activeWrappers = Array.isArray(wrappers)
            ? wrappers.filter((w) => !w.failed)
            : null;
          if (activeWrappers && activeWrappers.length > 0) {
            const workerWrapper = activeWrappers.reduce((a, b) =>
              a.getJobCount() < b.getJobCount() ? a : b,
            );
            const wasVerified = workerWrapper.verified;
            const jobBuffer = wasVerified ? buffer : buffer.slice(0);
            try {
              const { decoded } = await workerWrapper.submitJob(
                { compression, decoderParameters, buffer: jobBuffer },
                [jobBuffer],
              );
              return decoded;
            } catch (err) {
              if (!wasVerified || workerWrapper.failed) {
                await this.destroy();
                const decoder = await getDecoder(
                  compression,
                  decoderParameters,
                );
                return decoder.decode(buffer);
              }
              throw err;
            }
          } else {
            this.workerWrappers = null;
          }
        }
        const decoder = await getDecoder(compression, decoderParameters);
        return decoder.decode(buffer);
      },
    };
  }
  async destroy() {
    if (this.workerWrappers) {
      const pending = this.workerWrappers;
      this.workerWrappers = null;
      const wrappers = await pending;
      if (Array.isArray(wrappers)) {
        wrappers.forEach((worker) => {
          worker.terminate();
        });
      }
    }
  }
}

export default Pool;
`;

/**
 * Vite plugin that hardens `geotiff`'s `Pool` against strict-CSP `worker-src 'none'`
 * environments so synchronous `new Worker(blob:...)` throws or asynchronous worker
 * startup errors seamlessly fall back to main-thread `getDecoder()` decoding.
 *
 * @returns {import("vite").Plugin}
 */
export function geotiffCspVitePlugin() {
  return {
    name: "eox-mcp-geotiff-csp",
    transform(code, id) {
      if (!GEOTIFF_POOL_ID_RE.test(id)) return null;
      if (!code.includes("class Pool")) return null;
      return CSP_SAFE_GEOTIFF_POOL_MODULE;
    },
  };
}

export default defineConfig({
  root: resolve(import.meta.dirname, "ui"),
  plugins: [
    eoxMcpAppVitePlugin(),
    numcodecsCspVitePlugin(),
    geotiffCspVitePlugin(),
    viteSingleFile(),
  ],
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
