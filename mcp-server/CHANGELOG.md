# Changelog

## [1.6.1](https://github.com/EOX-A/EOxElements/compare/elements-mcp-server-v1.6.0...elements-mcp-server-v1.6.1) (2026-12-30)


### Bug Fixes

* Sandbox and block active HTML/script responses on MCP data proxy ([#2829](https://github.com/EOX-A/EOxElements/issues/2829)) ([078a03b](https://github.com/EOX-A/EOxElements/commit/078a03b8f6d53dfde77278d655e8505458918db8))
* Sanitize HTML and CSS injection sinks in render_eox_ui payloads ([#2827](https://github.com/EOX-A/EOxElements/issues/2827)) ([b408611](https://github.com/EOX-A/EOxElements/commit/b4086113b6691b5ada5f01b9971eab3996b57ae9))

## [1.6.0](https://github.com/EOX-A/EOxElements/compare/elements-mcp-server-v1.5.0...elements-mcp-server-v1.6.0) (2026-12-29)


### Features

* Expose compare and EOxMapCompare in render_eox_ui schema ([#2825](https://github.com/EOX-A/EOxElements/issues/2825)) ([91c7fce](https://github.com/EOX-A/EOxElements/commit/91c7fce45cc220c8153c8b1d27e7f754856b2a6f))
* Proxy external geospatial layer origins in MCP UI ([#2824](https://github.com/EOX-A/EOxElements/issues/2824)) ([da1c9cf](https://github.com/EOX-A/EOxElements/commit/da1c9cf839f729fcc4a3397c37637317e2cda1f4))


### Bug Fixes

* Bundle advanced map layers and allow EOPF GeoZarr origin in MCP UI ([#2822](https://github.com/EOX-A/EOxElements/issues/2822)) ([8050e20](https://github.com/EOX-A/EOxElements/commit/8050e208847b7c1fb6a1a471b12a93b662e18007))

## [1.5.0](https://github.com/EOX-A/EOxElements/compare/elements-mcp-server-v1.4.0...elements-mcp-server-v1.5.0) (2026-12-28)


### Features

* Add read-only MCP tool annotations ([#2814](https://github.com/EOX-A/EOxElements/issues/2814)) ([8cd0a6f](https://github.com/EOX-A/EOxElements/commit/8cd0a6ff1befd72d1b7937dcefe2777b43e828a1))

## [1.4.0](https://github.com/EOX-A/EOxElements/compare/elements-mcp-server-v1.3.0...elements-mcp-server-v1.4.0) (2026-12-28)


### Features

* Add @eox/elements-mcp-app MCP Apps adapter and ui:// preview resource ([#2678](https://github.com/EOX-A/EOxElements/issues/2678)) ([c585976](https://github.com/EOX-A/EOxElements/commit/c5859766728d3da074982814194599c59b45723c))


### Bug Fixes

* Allow 0.0.0 workspace version for mcp-app before initial 0.1.0 publish ([#2801](https://github.com/EOX-A/EOxElements/issues/2801)) ([464f0fa](https://github.com/EOX-A/EOxElements/commit/464f0fa8f00388ea01dcf3816d3400b585ab5103))
* Widen mcp-app dependency range in mcp-server for 0.2.0 release ([#2799](https://github.com/EOX-A/EOxElements/issues/2799)) ([5cdcd3a](https://github.com/EOX-A/EOxElements/commit/5cdcd3ac08ec8e4ae330955590fe5ce471fc2c24))

## [1.3.0](https://github.com/EOX-A/EOxElements/compare/elements-mcp-server-v1.2.1...elements-mcp-server-v1.3.0) (2026-09-08)


### Features

* Mcp server/consolidate tools ([#2522](https://github.com/EOX-A/EOxElements/issues/2522)) ([0dcd839](https://github.com/EOX-A/EOxElements/commit/0dcd839d79196a63a76cfbd900878fadf5442042))

## [1.2.1](https://github.com/EOX-A/EOxElements/compare/elements-mcp-server-v1.2.0...elements-mcp-server-v1.2.1) (2026-05-21)


### Bug Fixes

* Proper landing page for server endpoint ([8a301a7](https://github.com/EOX-A/EOxElements/commit/8a301a7552a768cc8a7eb3c7cb6eff2199ee784f))
* Server factory preventing double connection attempts ([b73034c](https://github.com/EOX-A/EOxElements/commit/b73034cb5c7b26c2826dfe3aaecd638fb51c3886))
* Use same version number everywhere ([d80440e](https://github.com/EOX-A/EOxElements/commit/d80440ebe653b488a54bdf79c38ca7d3c2212bb6))

## [1.2.0](https://github.com/EOX-A/EOxElements/compare/elements-mcp-server-v1.1.0...elements-mcp-server-v1.2.0) (2026-05-21)


### Features

* **mcp-server:** Enable CORS support for frontend integration ([#2348](https://github.com/EOX-A/EOxElements/issues/2348)) ([891459d](https://github.com/EOX-A/EOxElements/commit/891459da6e7360672b5a575b3576b2f3e24c6098))

## [1.1.0](https://github.com/EOX-A/EOxElements/compare/elements-mcp-server-v1.0.1...elements-mcp-server-v1.1.0) (2026-01-21)


### Features

* Use hosted endpoint by default ([#2097](https://github.com/EOX-A/EOxElements/issues/2097)) ([96cce5c](https://github.com/EOX-A/EOxElements/commit/96cce5c93f5da4aa2f387f2964d5c37c3ef7bcf9))

## [1.0.1](https://github.com/EOX-A/EOxElements/compare/elements-mcp-server-v1.0.0...elements-mcp-server-v1.0.1) (2025-12-16)


### Bug Fixes

* Server json ([a6c1e40](https://github.com/EOX-A/EOxElements/commit/a6c1e4079a9592125e4172efea30c559142a0ac3))

## [1.0.0](https://github.com/EOX-A/EOxElements/compare/elements-mcp-server-v0.0.0...elements-mcp-server-v1.0.0) (2025-12-15)


### Features

* Add MCP server and llms.txt ([#2015](https://github.com/EOX-A/EOxElements/issues/2015)) ([715eb73](https://github.com/EOX-A/EOxElements/commit/715eb73fae3a454116114eeecd0ef08e21321f75))
