# Changelog

## [1.12.1](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.12.0...layercontrol-v1.12.1) (2026-12-28)


### Bug Fixes

* Preserve configured GeoZarr min/max slider values across layerConfig updates ([#2780](https://github.com/EOX-A/EOxElements/issues/2780)) ([1d632a8](https://github.com/EOX-A/EOxElements/commit/1d632a87d6cb8afaeefbf41b9518ab24ca061731))
* Prevent willUpdate from overwriting synced GeoZarr layerConfig values ([#2797](https://github.com/EOX-A/EOxElements/issues/2797)) ([dc826f7](https://github.com/EOX-A/EOxElements/commit/dc826f7ac6316fa313d73b7bc6c34e17da3820d4))

## [1.12.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.11.2...layercontrol-v1.12.0) (2026-12-10)


### Features

* Scale raster legend labels and restore live ranges ([#2735](https://github.com/EOX-A/EOxElements/issues/2735)) ([18f0638](https://github.com/EOX-A/EOxElements/commit/18f063887b9d6b6a856a628875631d217c092a40))

## [1.11.2](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.11.1...layercontrol-v1.11.2) (2026-12-01)


### Bug Fixes

* Geozarr non-temporal dimensions (depth) slider creation rework ([#2689](https://github.com/EOX-A/EOxElements/issues/2689)) ([fb71e55](https://github.com/EOX-A/EOxElements/commit/fb71e55480435583a094ef104b5ff0ce8385a4cb))
* Geozarr use visualization_range for presetting the range default if available, use valid_range for eligible min/max which was available up to now ([#2701](https://github.com/EOX-A/EOxElements/issues/2701)) ([7cd83cb](https://github.com/EOX-A/EOxElements/commit/7cd83cba7d138a01d40d3a54df662327cd4a4cb2))
* Prevent GeoZarr variable switch loops and redundant dimension/style updates ([#2706](https://github.com/EOX-A/EOxElements/issues/2706)) ([b9d8409](https://github.com/EOX-A/EOxElements/commit/b9d840988ed0e80648d707275e9c23487b67701e))

## [1.11.1](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.11.0...layercontrol-v1.11.1) (2026-12-01)


### Bug Fixes

* Case insensitive lookup for matching colormap ([#2720](https://github.com/EOX-A/EOxElements/issues/2720)) ([b82ca5a](https://github.com/EOX-A/EOxElements/commit/b82ca5a2a09396547ade8253b535080c3abc6f57))
* Move globe updates to eox-map ([#2668](https://github.com/EOX-A/EOxElements/issues/2668)) ([7cc8411](https://github.com/EOX-A/EOxElements/commit/7cc841116e3f248c22ea034da3e486fb57b887fd))


### Dependencies

* The following workspace dependencies were updated
  * peerDependencies
    * @eox/jsonform bumped from * to 1.15.1

## [1.11.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.10.1...layercontrol-v1.11.0) (2026-11-24)


### Features

* Standardize user activity events across EOxElements ([#2648](https://github.com/EOX-A/EOxElements/issues/2648)) ([37643fc](https://github.com/EOX-A/EOxElements/commit/37643fcc119cb82fe564be6b7716acf4d7952eb6))


### Bug Fixes

* GeoZarr initial style variable race condition and support minmax range slider format ([#2685](https://github.com/EOX-A/EOxElements/issues/2685)) ([d191c4b](https://github.com/EOX-A/EOxElements/commit/d191c4b8b68e311aa51a9dcb8f13b6516ffa51bb))
* Geozarr range rounding and legend tick format ([#2686](https://github.com/EOX-A/EOxElements/issues/2686)) ([f2ed9d3](https://github.com/EOX-A/EOxElements/commit/f2ed9d37e0fb93c996d2e5bcab6321af1921ee1e))
* Timecontrol does not emit extra change event when it just auto-removes milliseconds ([#2681](https://github.com/EOX-A/EOxElements/issues/2681)) ([05a3c58](https://github.com/EOX-A/EOxElements/commit/05a3c58572144d03260ad3108cf2ed7580b9eb62))
* Update cached tile url after a source update ([#2659](https://github.com/EOX-A/EOxElements/issues/2659)) ([10ccc6e](https://github.com/EOX-A/EOxElements/commit/10ccc6e416662c538250db21c644bfd445590aad))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @eox/elements-utils bumped from ^1.2.0 to ^1.3.0
  * devDependencies
    * @eox/jsonform bumped from * to 1.15.0
    * @eox/map bumped from * to 2.11.0
  * peerDependencies
    * @eox/jsonform bumped from * to 1.15.0
    * @eox/timecontrol bumped from >=2.0.0 to >=2.11.0

## [1.10.1](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.10.0...layercontrol-v1.10.1) (2026-10-20)


### Bug Fixes

* AnyOf config form fields when no start values exist ([#2594](https://github.com/EOX-A/EOxElements/issues/2594)) ([2da5f37](https://github.com/EOX-A/EOxElements/commit/2da5f37c57cbca061919cf1b2dc9cbfb3bab5745))
* Debounce time slice updates in the layer datetime tool ([#2590](https://github.com/EOX-A/EOxElements/issues/2590)) ([3677b05](https://github.com/EOX-A/EOxElements/commit/3677b0503c81d79686c9064763fa0a5d4e4b6a98))
* Hide the datetime tool when layerDatetime has no`controlValues` ([#2606](https://github.com/EOX-A/EOxElements/issues/2606)) ([40884c0](https://github.com/EOX-A/EOxElements/commit/40884c0495144dca6386f8b9e903477cbe8622df))

## [1.10.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.9.0...layercontrol-v1.10.0) (2026-10-15)


### Features

* Support multidimensional geozarr layer configuration and band switching ([#2570](https://github.com/EOX-A/EOxElements/issues/2570)) ([2f5b441](https://github.com/EOX-A/EOxElements/commit/2f5b4413fbe4b3e7640430ab5314578b5be4365b))


### Bug Fixes

* Alternative update without setting up or checking the zarr layer ([#2555](https://github.com/EOX-A/EOxElements/issues/2555)) ([7f24b7b](https://github.com/EOX-A/EOxElements/commit/7f24b7b04690e3b22707ccb7f967c1d3c8a33ef6))

## [1.9.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.8.3...layercontrol-v1.9.0) (2026-09-28)


### Features

* GeoZarr support ([#2497](https://github.com/EOX-A/EOxElements/issues/2497)) ([193e619](https://github.com/EOX-A/EOxElements/commit/193e619a4c3af9b9c390d309958ccb9367e4ff63))

## [1.8.3](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.8.2...layercontrol-v1.8.3) (2026-08-24)


### Bug Fixes

* Jsonform round based on step for minmaxslider ([#2472](https://github.com/EOX-A/EOxElements/issues/2472)) ([8f766be](https://github.com/EOX-A/EOxElements/commit/8f766be8e337025fdc67c0190418cd4e41a64bd7))

## [1.8.2](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.8.1...layercontrol-v1.8.2) (2026-07-27)


### Bug Fixes

* LayerConfig removeProperties behaviour ([#2445](https://github.com/EOX-A/EOxElements/issues/2445)) ([5207e84](https://github.com/EOX-A/EOxElements/commit/5207e84b3882f4df8a8ddd1dd6ae92b80b786825))

## [1.8.1](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.8.0...layercontrol-v1.8.1) (2026-07-20)


### Bug Fixes

* Seed `layerConfig` start values for anyOf/oneOf/allOf schemas ([#2447](https://github.com/EOX-A/EOxElements/issues/2447)) ([2e85928](https://github.com/EOX-A/EOxElements/commit/2e859287312853baafbe2b7e0ae99a6e36b89380))

## [1.8.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.7.0...layercontrol-v1.8.0) (2026-06-18)


### Features

* Layercontrol dynamic legend colormap with a registry ([#2391](https://github.com/EOX-A/EOxElements/issues/2391)) ([a0e88e0](https://github.com/EOX-A/EOxElements/commit/a0e88e0dfd7afcf16487065c1de24e3e29e1dd12))
* Update wms and wmts params by layercontrol config change ([#2381](https://github.com/EOX-A/EOxElements/issues/2381)) ([b24111c](https://github.com/EOX-A/EOxElements/commit/b24111cd227933c7bb8d712355d4a1ce79493307))

## [1.7.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.6.0...layercontrol-v1.7.0) (2026-05-19)


### Features

* Export updateVectorLayerStyle function ([#2327](https://github.com/EOX-A/EOxElements/issues/2327)) ([e1b91d0](https://github.com/EOX-A/EOxElements/commit/e1b91d0042a776dcac7ebce3d791aaf6fc8ad882))

## [1.6.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.5.0...layercontrol-v1.6.0) (2026-05-05)


### Features

* Support stringified JSON for attributes ([#2304](https://github.com/EOX-A/EOxElements/issues/2304)) ([f30e5b0](https://github.com/EOX-A/EOxElements/commit/f30e5b07730ba10acb1b07237856e9675c2faf67))

## [1.5.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.4.2...layercontrol-v1.5.0) (2026-04-30)


### Features

* Auto-expand tools ([#2273](https://github.com/EOX-A/EOxElements/issues/2273)) ([fe4d24c](https://github.com/EOX-A/EOxElements/commit/fe4d24c15692115b1da8161463a94b94d53e5e8d))
* Support for UTC datetime in `eox-layercontrol-layer-datetime` ([#2265](https://github.com/EOX-A/EOxElements/issues/2265)) ([35f7c68](https://github.com/EOX-A/EOxElements/commit/35f7c6811b8dae3d46eeadc0cad9d76490835617))


### Bug Fixes

* Increase version of color-legend-element to 1.4.0 ([#2289](https://github.com/EOX-A/EOxElements/issues/2289)) ([6a49d66](https://github.com/EOX-A/EOxElements/commit/6a49d66ca5af71e79a0d5fd22f820fffab801adb))
* **style:** Layer type visibility css var ([#2286](https://github.com/EOX-A/EOxElements/issues/2286)) ([0a1b53b](https://github.com/EOX-A/EOxElements/commit/0a1b53b214df5302b1c0d9aeb6330d2afcbab48d))
* **style:** Rotate layercontrol tools button ([#2272](https://github.com/EOX-A/EOxElements/issues/2272)) ([1c17ddd](https://github.com/EOX-A/EOxElements/commit/1c17ddd2fb369a6894d942cb20fc4cdddd23d99b))
* **style:** Vertical padding for list items and tools ([#2271](https://github.com/EOX-A/EOxElements/issues/2271)) ([34d6fe2](https://github.com/EOX-A/EOxElements/commit/34d6fe2a57422dd86dec49e9feb975568c6b7ae4))
* Update 3D (XYZ) layers url's when params changed in layerConfig ([#2215](https://github.com/EOX-A/EOxElements/issues/2215)) ([d5e771b](https://github.com/EOX-A/EOxElements/commit/d5e771b6bc1a6dbd4ad6026b5f4374e7d0e9a140))

## [1.4.2](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.4.1...layercontrol-v1.4.2) (2026-04-13)


### Bug Fixes

* **style:** Remove hardcoded tools background ([#2234](https://github.com/EOX-A/EOxElements/issues/2234)) ([26850ec](https://github.com/EOX-A/EOxElements/commit/26850ec357bee59eecdb6352c4e15cd98840286b))

## [1.4.1](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.4.0...layercontrol-v1.4.1) (2026-02-27)


### Bug Fixes

* Remove tileUrl params on date change ([#2160](https://github.com/EOX-A/EOxElements/issues/2160)) ([6cd023e](https://github.com/EOX-A/EOxElements/commit/6cd023ec371febfad8861780137b25582ceda8c8))

## [1.4.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.3.2...layercontrol-v1.4.0) (2026-01-23)


### Features

* Configurable animate on timecontrol slider ([#2104](https://github.com/EOX-A/EOxElements/issues/2104)) ([85e6272](https://github.com/EOX-A/EOxElements/commit/85e62726c6e88bf087464334bba4f1bbee826b17))


### Bug Fixes

* Layer datetime emission ([#2092](https://github.com/EOX-A/EOxElements/issues/2092)) ([a65da8b](https://github.com/EOX-A/EOxElements/commit/a65da8babca7f94be358183c34af80880b8217c6))

## [1.3.2](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.3.1...layercontrol-v1.3.2) (2025-12-13)


### Bug Fixes

* Changes related to new timecontrol version  ([#2002](https://github.com/EOX-A/EOxElements/issues/2002)) ([2b8a443](https://github.com/EOX-A/EOxElements/commit/2b8a4434719a79558c9f705c9e578145c271ebf8))

## [1.3.1](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.3.0...layercontrol-v1.3.1) (2025-10-22)


### Bug Fixes

* Bubble up `layerConfig:change` event ([#1877](https://github.com/EOX-A/EOxElements/issues/1877)) ([a095afb](https://github.com/EOX-A/EOxElements/commit/a095afbba4113bd1ed57dc234af4e59d8e76c8c7))

## [1.3.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.2.1...layercontrol-v1.3.0) (2025-10-08)


### Features

* Introduce `options.removeProperties` to tileURL layerConfig ([#1852](https://github.com/EOX-A/EOxElements/issues/1852)) ([e6b24c5](https://github.com/EOX-A/EOxElements/commit/e6b24c51610199c27de2e3481ae32df20450448b))


### Bug Fixes

* LayerConfig showing the legend when it matches `boundTo` ([#1854](https://github.com/EOX-A/EOxElements/issues/1854)) ([8e7bb7d](https://github.com/EOX-A/EOxElements/commit/8e7bb7d05228cc30fe527d12efd95ccf6f41f22a))

## [1.2.1](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.2.0...layercontrol-v1.2.1) (2025-10-03)


### Bug Fixes

* Missing passing of `customEditorInterfaces` ([#1850](https://github.com/EOX-A/EOxElements/issues/1850)) ([62a38a8](https://github.com/EOX-A/EOxElements/commit/62a38a8a3b155759dafa7b4b1d3b44a312268416))

## [1.2.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.1.3...layercontrol-v1.2.0) (2025-10-03)


### Features

* Support custom editor interfaces ([#1849](https://github.com/EOX-A/EOxElements/issues/1849)) ([802597e](https://github.com/EOX-A/EOxElements/commit/802597e80067bcfa19cdbe4cb59f08887774e163))


### Bug Fixes

* If startvalue not available an object full of undefineds and NaN values was created that blocked rendering the field in the form ([#1847](https://github.com/EOX-A/EOxElements/issues/1847)) ([13e5635](https://github.com/EOX-A/EOxElements/commit/13e5635560fd8bc38fe4d822bb79331403673fb6))

## [1.1.3](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.1.2...layercontrol-v1.1.3) (2025-09-17)


### Bug Fixes

* Handle array values in update-url helper ([#1828](https://github.com/EOX-A/EOxElements/issues/1828)) ([5a4b61e](https://github.com/EOX-A/EOxElements/commit/5a4b61e78d81a8790d67b57118660baacd51dd39))

## [1.1.2](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.1.1...layercontrol-v1.1.2) (2025-07-29)


### Bug Fixes

* **deps:** Update elements-utils package ([#1797](https://github.com/EOX-A/EOxElements/issues/1797)) ([b0d4758](https://github.com/EOX-A/EOxElements/commit/b0d4758d1499480a77ccd4015827a76a9920553e))

## [1.1.1](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.1.0...layercontrol-v1.1.1) (2025-07-15)


### Bug Fixes

* Emit datetime update ([#1769](https://github.com/EOX-A/EOxElements/issues/1769)) ([f054b19](https://github.com/EOX-A/EOxElements/commit/f054b199d689b7dd1df03c2b2530b5f2eb8c6bb2))

## [1.1.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.0.1...layercontrol-v1.1.0) (2025-07-10)


### Features

* Add support for globall exclusive layers ([#1753](https://github.com/EOX-A/EOxElements/issues/1753)) ([4f22e1e](https://github.com/EOX-A/EOxElements/commit/4f22e1e6e92abf77f4eae06b54bad4d4ddc4b3c8))

## [1.0.1](https://github.com/EOX-A/EOxElements/compare/layercontrol-v1.0.0...layercontrol-v1.0.1) (2025-07-08)


### Bug Fixes

* Missing shadowroot on layer-tools causing CSS duplication ([#1749](https://github.com/EOX-A/EOxElements/issues/1749)) ([97444b5](https://github.com/EOX-A/EOxElements/commit/97444b5ca4d008c734e522e89792eefae70fa4ae))

## [1.0.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.29.1...layercontrol-v1.0.0) (2025-06-30)


### Features

* **style:** Use unified ui package ([#1583](https://github.com/EOX-A/EOxElements/issues/1583)) ([239cdc1](https://github.com/EOX-A/EOxElements/commit/239cdc12d1e792ad77a52b5e8b8e51586e836141))

## [0.29.1](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.29.0...layercontrol-v0.29.1) (2025-02-26)


### Bug Fixes

* Typescript exports ([#1568](https://github.com/EOX-A/EOxElements/issues/1568)) ([6ee10d0](https://github.com/EOX-A/EOxElements/commit/6ee10d0c3898ca1afaeb3c2adc9581b39f897f2c))

## [0.29.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.28.1...layercontrol-v0.29.0) (2025-01-22)


### Features

* Introduce multiple and conditional legends ([#1491](https://github.com/EOX-A/EOxElements/issues/1491)) ([919ea60](https://github.com/EOX-A/EOxElements/commit/919ea60df913a5562fb8df226e86b0a4acfe1779))

## [0.28.1](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.28.0...layercontrol-v0.28.1) (2025-01-08)


### Bug Fixes

* **deps:** Update elements-utils package ([#1471](https://github.com/EOX-A/EOxElements/issues/1471)) ([5b56ed5](https://github.com/EOX-A/EOxElements/commit/5b56ed50aeda0f0ad7044d3b26d0bcca568dcce4))

## [0.28.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.27.1...layercontrol-v0.28.0) (2024-12-19)


### ⚠ BREAKING CHANGES

* align play button property with others (`disablePlay`-> `play`) ([#1450](https://github.com/EOX-A/EOxElements/issues/1450))

### Features

* Pass displayFormat property to timecontrol ([#1444](https://github.com/EOX-A/EOxElements/issues/1444)) ([9e6ad8e](https://github.com/EOX-A/EOxElements/commit/9e6ad8ebf08f4a8b0075e4395b1af9d89a65b4a0))
* Time control navigation property ([#1449](https://github.com/EOX-A/EOxElements/issues/1449)) ([143c413](https://github.com/EOX-A/EOxElements/commit/143c413be57cb33ed58ccb5c7d3aaf66fd7d0a43))


### Bug Fixes

* Align play button property with others (`disablePlay`-&gt; `play`) ([#1450](https://github.com/EOX-A/EOxElements/issues/1450)) ([73328a1](https://github.com/EOX-A/EOxElements/commit/73328a1d31269d0957e6e4528e41a98d117e3be0))
* **style:** Summary & spacing CSS variables ([#1447](https://github.com/EOX-A/EOxElements/issues/1447)) ([9b09ec9](https://github.com/EOX-A/EOxElements/commit/9b09ec94ff1eb76644f7b45aefe54c4b490c1a49))

## [0.27.1](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.27.0...layercontrol-v0.27.1) (2024-12-18)


### Bug Fixes

* **style:** Remove added margin of layer legend ([1ee6f96](https://github.com/EOX-A/EOxElements/commit/1ee6f961fabd8a72fb6f006f4d61f7a01d06221c))

## [0.27.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.26.0...layercontrol-v0.27.0) (2024-12-18)


### Features

* **style:** Improve rendering of layer tools list display ([#1440](https://github.com/EOX-A/EOxElements/issues/1440)) ([e8c16d4](https://github.com/EOX-A/EOxElements/commit/e8c16d4eec3197a48565088e45059603c939c08a))


### Bug Fixes

* **style:** Add missing padding to slots ([931908b](https://github.com/EOX-A/EOxElements/commit/931908bd42aa43d3fb3ce04111bbbfdb2bafde77))
* **style:** Prevent legend and info overflow ([#1413](https://github.com/EOX-A/EOxElements/issues/1413)) ([8291a53](https://github.com/EOX-A/EOxElements/commit/8291a53696a39da6c40776c8e9dd87b85ab5fd94))
* **style:** Replace bg colors with css variables ([#1430](https://github.com/EOX-A/EOxElements/issues/1430)) ([23c74dd](https://github.com/EOX-A/EOxElements/commit/23c74ddf58af3f148f475070dbe8eb000068ac79))

## [0.26.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.25.2...layercontrol-v0.26.0) (2024-12-12)


### Features

* Color swatches for layers and layer groups ([#1379](https://github.com/EOX-A/EOxElements/issues/1379)) ([c6bd1ce](https://github.com/EOX-A/EOxElements/commit/c6bd1ce6059d6ab15d34287da9be7ae4201b38a1))

## [0.25.2](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.25.1...layercontrol-v0.25.2) (2024-11-28)


### Bug Fixes

* **deps:** Include missing packages ([68ed71c](https://github.com/EOX-A/EOxElements/commit/68ed71c53f009ac7b0680ead53ffdc18c5bfebc7))

## [0.25.1](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.25.0...layercontrol-v0.25.1) (2024-11-25)


### Bug Fixes

* **deps:** Include sortablejs in dependencies ([8390657](https://github.com/EOX-A/EOxElements/commit/839065794f13f0ab1d6a8586957a8b21611750ff))

## [0.25.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.24.0...layercontrol-v0.25.0) (2024-11-21)


### Features

* Css variable customization ([425b2bf](https://github.com/EOX-A/EOxElements/commit/425b2bff849cfb15f037d742f2a9e094f23abe98))

## [0.24.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.23.0...layercontrol-v0.24.0) (2024-11-07)


### Features

* Build and include element's type declarations ([#1353](https://github.com/EOX-A/EOxElements/issues/1353)) ([f17166e](https://github.com/EOX-A/EOxElements/commit/f17166e292ce546a2ff45433a05248330eb63713))

## [0.23.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.22.0...layercontrol-v0.23.0) (2024-10-17)


### Features

* **build:** Provide un-bundled element by default (bundled version still available in dist folder) ([#1065](https://github.com/EOX-A/EOxElements/issues/1065)) ([333e324](https://github.com/EOX-A/EOxElements/commit/333e324def0354992fadd4640fc2ee9b72a545b4))

## [0.22.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.21.1...layercontrol-v0.22.0) (2024-10-08)


### Features

* Dynamic color legend ([#1297](https://github.com/EOX-A/EOxElements/issues/1297)) ([69c4569](https://github.com/EOX-A/EOxElements/commit/69c45690f6c3d9c80903627ce7677694178929b7))

## [0.21.1](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.21.0...layercontrol-v0.21.1) (2024-09-26)


### Bug Fixes

* **style:** Introduce padding variable ([#1282](https://github.com/EOX-A/EOxElements/issues/1282)) ([3b0cdb8](https://github.com/EOX-A/EOxElements/commit/3b0cdb8e264476cfbb8b6fcf0c468a9ed90dbf8a))

## [0.21.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.20.0...layercontrol-v0.21.0) (2024-09-23)


### Features

* Changed update of style to throttle ([#1264](https://github.com/EOX-A/EOxElements/issues/1264)) ([5efa15b](https://github.com/EOX-A/EOxElements/commit/5efa15bc34adf3fc2a2f03e88e5348cb20eaee64))
* Implementation of list style option for layer tools ([#1250](https://github.com/EOX-A/EOxElements/issues/1250)) ([74241ad](https://github.com/EOX-A/EOxElements/commit/74241ad8bb1b4099e9a67def3dc1e68030939581))


### Bug Fixes

* Update maps tiles url to public domain ([#1262](https://github.com/EOX-A/EOxElements/issues/1262)) ([3f57038](https://github.com/EOX-A/EOxElements/commit/3f570381472beb3d93656958d818eece4084ef65))

## [0.20.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.19.0...layercontrol-v0.20.0) (2024-08-12)


### Features

* Introduce Layercontrol datetime tool ([#1162](https://github.com/EOX-A/EOxElements/issues/1162)) ([6df8daa](https://github.com/EOX-A/EOxElements/commit/6df8daac8d8be6bf7d0a3447c940e2810734f739))

## [0.19.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.18.1...layercontrol-v0.19.0) (2024-08-06)


### Features

* Allow passing `eox-map` DOM element to `for` property reactively ([#1152](https://github.com/EOX-A/EOxElements/issues/1152)) ([379d885](https://github.com/EOX-A/EOxElements/commit/379d885ddf14980e6b861172fbd066df36bf152d))

## [0.18.1](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.18.0...layercontrol-v0.18.1) (2024-07-31)


### Features

* Support updating style variables from layer configurations  ([#1088](https://github.com/EOX-A/EOxElements/issues/1088)) ([a049923](https://github.com/EOX-A/EOxElements/commit/a049923fea5893567013904910bea7edc5af2b0e))

## [0.18.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.17.5...layercontrol-v0.18.0) (2024-07-23)


### Features

* Allow passing an eox-map DOM element to `for` property  ([#1107](https://github.com/EOX-A/EOxElements/issues/1107)) ([1947f7f](https://github.com/EOX-A/EOxElements/commit/1947f7f574071611d061a7479da0a9e1e44eda69))

## [0.17.5](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.17.4...layercontrol-v0.17.5) (2024-06-25)


### Bug Fixes

* Add support for exclusive groups ([#1058](https://github.com/EOX-A/EOxElements/issues/1058)) ([d05e8d6](https://github.com/EOX-A/EOxElements/commit/d05e8d6833432427b887026e29fd970244a441a9))

## [0.17.4](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.17.3...layercontrol-v0.17.4) (2024-06-12)


### Miscellaneous chores

* Adaptations for updated ol version ([#987](https://github.com/EOX-A/EOxElements/issues/987)) ([5475125](https://github.com/EOX-A/EOxElements/commit/5475125ae7e280550f8ab90e18cad011d478579e))

## [0.17.3](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.17.2...layercontrol-v0.17.3) (2024-04-22)


### Bug Fixes

* Infinite rendering loop ([#875](https://github.com/EOX-A/EOxElements/issues/875)) ([2f7dd5e](https://github.com/EOX-A/EOxElements/commit/2f7dd5e948bc9a7745c4d1f2d06ffce6b6d75162))

## [0.17.2](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.17.1...layercontrol-v0.17.2) (2024-03-25)


### Bug Fixes

* Replace startVals with value in jsonform usage ([#776](https://github.com/EOX-A/EOxElements/issues/776)) ([66e9b66](https://github.com/EOX-A/EOxElements/commit/66e9b6679d8a4f9e38b89aa5a985b50b0c91c989))

## [0.17.1](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.17.0...layercontrol-v0.17.1) (2024-03-11)


### Bug Fixes

* Only use layerConfig element when layerConfig property is used ([#735](https://github.com/EOX-A/EOxElements/issues/735)) ([16d7dc2](https://github.com/EOX-A/EOxElements/commit/16d7dc2524a0af3c685c62d01294cbee5eb3d28b))

## [0.17.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.16.0...layercontrol-v0.17.0) (2024-03-07)


### Features

* Dispatch layerchange event ([#721](https://github.com/EOX-A/EOxElements/issues/721)) ([6f54911](https://github.com/EOX-A/EOxElements/commit/6f54911c7c786caa30fd580dca82fe645387a8af))

## [0.16.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.15.1...layercontrol-v0.16.0) (2024-03-05)


### ⚠ BREAKING CHANGES

* remove @eox/jsonform from layercontrol bundle ([#714](https://github.com/EOX-A/EOxElements/issues/714))

### Bug Fixes

* Remove @eox/jsonform from layercontrol bundle ([#714](https://github.com/EOX-A/EOxElements/issues/714)) ([273cb6c](https://github.com/EOX-A/EOxElements/commit/273cb6c051d34872df79a0465980e124e8043eaf))

## [0.15.1](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.15.0...layercontrol-v0.15.1) (2024-02-19)


### Bug Fixes

* Debounce data change function in layer config ([#656](https://github.com/EOX-A/EOxElements/issues/656)) ([8fc3006](https://github.com/EOX-A/EOxElements/commit/8fc3006e28d38b3e2957012c57d00b8b32526ebe))

## [0.15.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.14.0...layercontrol-v0.15.0) (2024-02-15)


### Features

* Hide styled details marker if no children are in group ([#651](https://github.com/EOX-A/EOxElements/issues/651)) ([37bafeb](https://github.com/EOX-A/EOxElements/commit/37bafeb4b06db6d4db53db996fa64d5e8ae0fe47))


### Bug Fixes

* Don't expand layer if `layerControlExpand` is falsy ([#653](https://github.com/EOX-A/EOxElements/issues/653)) ([3d70769](https://github.com/EOX-A/EOxElements/commit/3d707690e82de29ea585d3ce1de89e37ee9b1af6))
* **test:** Mock map layer order ([#654](https://github.com/EOX-A/EOxElements/issues/654)) ([31c61ac](https://github.com/EOX-A/EOxElements/commit/31c61ac57ad5ba455bc90415626ed8582940d242))

## [0.14.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.13.1...layercontrol-v0.14.0) (2024-01-17)


### Features

* Allow sorting layers by dragging them ([#582](https://github.com/EOX-A/EOxElements/issues/582)) ([fea7392](https://github.com/EOX-A/EOxElements/commit/fea73924a0fff64436f21a21b0c735e331702623))


### Bug Fixes

* Make sure a fallback layer id is rendered in time in order to support sorting ([#588](https://github.com/EOX-A/EOxElements/issues/588)) ([acced90](https://github.com/EOX-A/EOxElements/commit/acced905e93ec89f6ee071e871b217b7423f74e9))
* Properly render single action button ([#581](https://github.com/EOX-A/EOxElements/issues/581)) ([945d9db](https://github.com/EOX-A/EOxElements/commit/945d9dbcf87ceea8d23c359bee6a957c603bc2a1))
* Replace empty button to fix firefox sorting ([#583](https://github.com/EOX-A/EOxElements/issues/583)) ([6d9610a](https://github.com/EOX-A/EOxElements/commit/6d9610a7164542302acc076e5239deb070f78b6d))

## [0.13.1](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.13.0...layercontrol-v0.13.1) (2023-12-22)


### Bug Fixes

* Various unstyled mode, jsdocs and cypress test fixes ([#546](https://github.com/EOX-A/EOxElements/issues/546)) ([370740b](https://github.com/EOX-A/EOxElements/commit/370740be9d7d6b8f060b3c68b56118d033be22a5))

## [0.13.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.12.0...layercontrol-v0.13.0) (2023-12-21)


### Bug Fixes

* **test:** Prevent build fail due to async call ([#539](https://github.com/EOX-A/EOxElements/issues/539)) ([09d1e03](https://github.com/EOX-A/EOxElements/commit/09d1e03698d5f2bc34d9cf316bd48e1bebb1dd8d))


### Code Refactoring

* New structure ([#527](https://github.com/EOX-A/EOxElements/issues/527)) ([9968efb](https://github.com/EOX-A/EOxElements/commit/9968efb1e87933062cd8d550d5afca337cd779b3))

## [0.12.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.11.4...layercontrol-v0.12.0) (2023-12-13)


### Features

* External WMS/XYZ layer adding ([#502](https://github.com/EOX-A/EOxElements/issues/502)) ([9b9e005](https://github.com/EOX-A/EOxElements/commit/9b9e0050355276bb3c5450ae0d3a23bfcbafd7ed))

## [0.11.4](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.11.3...layercontrol-v0.11.4) (2023-12-07)


### Miscellaneous Chores

* Adaptations for eox-map reactive properties ([5121bca](https://github.com/EOX-A/EOxElements/commit/5121bcab7f68ecbee4bdd8899303c6c1b18ca78d))

## [0.11.3](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.11.2...layercontrol-v0.11.3) (2023-12-05)


### Bug Fixes

* Sorting with optional & hidden layers ([#491](https://github.com/EOX-A/EOxElements/issues/491)) ([da132e7](https://github.com/EOX-A/EOxElements/commit/da132e723133b11ca3db916d97e7333ab84df1da))

## [0.11.2](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.11.1...layercontrol-v0.11.2) (2023-11-29)


### Bug Fixes

* Make currently active tab unselectable ([#482](https://github.com/EOX-A/EOxElements/issues/482)) ([dcbb7ff](https://github.com/EOX-A/EOxElements/commit/dcbb7fff987036a53aed3d17120d03b4c585d3cc))
* Mobile sorting improvement and handling of hidden layers ([#344](https://github.com/EOX-A/EOxElements/issues/344)) ([82e12b3](https://github.com/EOX-A/EOxElements/commit/82e12b3c43e64417dcef9a5b321388dcae26c6f6))

## [0.11.1](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.11.0...layercontrol-v0.11.1) (2023-11-23)


### Bug Fixes

* Handle `tileUrlFunction()` use case for `layerConfig` ([#451](https://github.com/EOX-A/EOxElements/issues/451)) ([0e75e6d](https://github.com/EOX-A/EOxElements/commit/0e75e6d818f02dcda086eed3fc60937aa2c175f9))
* Use default rendering for config tool button ([4879325](https://github.com/EOX-A/EOxElements/commit/4879325a3c401bfe9f2864cf9d9fc87030ef7db2))

## [0.11.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.10.0...layercontrol-v0.11.0) (2023-11-21)


### Features

* Added layer config tool with url param controls ([#430](https://github.com/EOX-A/EOxElements/issues/430)) ([75b29b3](https://github.com/EOX-A/EOxElements/commit/75b29b35e8f2e468a8c7c35f3c296549f367f28f))

## [0.10.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.9.0...layercontrol-v0.10.0) (2023-11-16)


### Features

* Add visual feedback if a layer is outside its min/max zoom ([09f5288](https://github.com/EOX-A/EOxElements/commit/09f5288de6e86aab72f8f6cee0ba4cce337c7cfe)), closes [#248](https://github.com/EOX-A/EOxElements/issues/248)


### Bug Fixes

* Update optional layer list after layer removal ([#391](https://github.com/EOX-A/EOxElements/issues/391)) ([36eb916](https://github.com/EOX-A/EOxElements/commit/36eb916cfe3886fd664c261f31f74b487f054125))

## [0.9.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.8.0...layercontrol-v0.9.0) (2023-11-03)


### Features

* Introduce optional shadow + styleOverride ([#386](https://github.com/EOX-A/EOxElements/issues/386)) ([a0a2b80](https://github.com/EOX-A/EOxElements/commit/a0a2b8010d092d254031ac8fa5e4945e2a401c6c))

## [0.8.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.7.1...layercontrol-v0.8.0) (2023-10-31)


### Features

* Introduce layerControlToolsExpand property ([266da0d](https://github.com/EOX-A/EOxElements/commit/266da0df89a6775f7e3def5e5de6b785c963a574))

## [0.7.1](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.7.0...layercontrol-v0.7.1) (2023-10-19)


### Bug Fixes

* Removed icon highlight on hover ([#345](https://github.com/EOX-A/EOxElements/issues/345)) ([68692f9](https://github.com/EOX-A/EOxElements/commit/68692f9f6ac24280086c07601c900d350cafd211))

## [0.7.0](https://github.com/EOX-A/EOxElements/compare/layercontrol-v0.6.8...layercontrol-v0.7.0) (2023-10-12)

### Miscellaneous Chores

- **docs:** Update readme ([47ece11](https://github.com/EOX-A/EOxElements/commit/47ece1152f093bde4761b6ddb4d7cbc553af7376))

## 0.6.8 (2023-10-11)

### Miscellaneous Chores

- Update readme ([82f3feb](https://github.com/EOX-A/EOxElements/commit/82f3feb2cb88965b9042fe5c9c9c0c2ba1e78c75))

## Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

<!--
    Add new changelog entries here.
    Each entry may be annotated with "Added", "Changed", "Removed", and "Fixed" or other sections mentioned in the definition of Keep A Changelog.

    Example release:

    ## [1.0.0] - May 16, 2023

    ### Added
    - New visual identity.

    ### Changed
    - Start using "changelog" over "change log" since it's the common usage.

    ### Removed
    - Section about "changelog" vs "CHANGELOG".

    ### Fixed
    - Fix typos in recent README changes.
    - Update outdated unreleased diff link.
-->

## Unreleased

### Added

- Delete button for layers and groups along with a Cypress unit test.
