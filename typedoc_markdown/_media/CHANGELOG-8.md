# Changelog

## [2.14.2](https://github.com/EOX-A/EOxElements/compare/map-v2.14.1...map-v2.14.2) (2026-12-30)


### Bug Fixes

* Prevent DOM XSS in WMS GetFeatureInfo Feature tooltip ([#2828](https://github.com/EOX-A/EOxElements/issues/2828)) ([a26845c](https://github.com/EOX-A/EOxElements/commit/a26845c528bf99c099722b53781160dcfddc7211))

## [2.14.1](https://github.com/EOX-A/EOxElements/compare/map-v2.14.0...map-v2.14.1) (2026-12-28)


### Bug Fixes

* Preserve pre-configured GeoZarr min/max values during metadata setup ([#2779](https://github.com/EOX-A/EOxElements/issues/2779)) ([4201f67](https://github.com/EOX-A/EOxElements/commit/4201f6702837c55bf3bdec63ce3681c767903aeb))
* Replace eval and new Function with CSP-safe helpers ([#2787](https://github.com/EOX-A/EOxElements/issues/2787)) ([e062cf3](https://github.com/EOX-A/EOxElements/commit/e062cf357f2eee0d2acc1a4b316ae89294544a2d))
* Support WKT/CRS parsing and ignore undefined keys on source updates ([#2774](https://github.com/EOX-A/EOxElements/issues/2774)) ([b2fc0c1](https://github.com/EOX-A/EOxElements/commit/b2fc0c19c5661b5c7939978c945cb37d585e05b2))

## [2.14.0](https://github.com/EOX-A/EOxElements/compare/map-v2.13.0...map-v2.14.0) (2026-12-10)


### Features

* Select, highlight and zoom to features on the globe as in 2D ([#2721](https://github.com/EOX-A/EOxElements/issues/2721)) ([d4eb15a](https://github.com/EOX-A/EOxElements/commit/d4eb15ae32bf8e8dcce9013df7fe772be3cc8017))
* Sync the map view with the 3D globe ([#2389](https://github.com/EOX-A/EOxElements/issues/2389)) ([9bc4f5d](https://github.com/EOX-A/EOxElements/commit/9bc4f5d9346214f762b5ab2076e37df830578250))


### Bug Fixes

* Decouple globe plugin from base map bundle ([#2750](https://github.com/EOX-A/EOxElements/issues/2750)) ([6fe2d70](https://github.com/EOX-A/EOxElements/commit/6fe2d70cc986630bc8998258b011b68e09a542ed))

## [2.13.0](https://github.com/EOX-A/EOxElements/compare/map-v2.12.1...map-v2.13.0) (2026-12-10)


### Features

* Auto-configure MapboxStyle for EPSG:4326 (WorldCRS84Quad) ([#2748](https://github.com/EOX-A/EOxElements/issues/2748)) ([ab95577](https://github.com/EOX-A/EOxElements/commit/ab955771f290a8572d8fcee43323b3389a1d0d4a))
* **map:** Allow loading features without fitting the view ([#2744](https://github.com/EOX-A/EOxElements/issues/2744)) ([0261037](https://github.com/EOX-A/EOxElements/commit/0261037b27a19931c76af0faea2ddd88b070c6ae))


### Bug Fixes

* Keep WMTS style parameters in sync with tile requests ([#2732](https://github.com/EOX-A/EOxElements/issues/2732)) ([69fe165](https://github.com/EOX-A/EOxElements/commit/69fe165f35db3d28da8f10146094de14a0e58c33))

## [2.12.1](https://github.com/EOX-A/EOxElements/compare/map-v2.12.0...map-v2.12.1) (2026-12-01)


### Bug Fixes

* Add a workaround for urn:ogc:def:crs:OGC:1.3:CRS84 not understood ([#2724](https://github.com/EOX-A/EOxElements/issues/2724)) ([a1d75ba](https://github.com/EOX-A/EOxElements/commit/a1d75ba1800504f840304c4fcbd964d2db1a8800))
* Geozarr non-temporal dimensions (depth) slider creation rework ([#2689](https://github.com/EOX-A/EOxElements/issues/2689)) ([fb71e55](https://github.com/EOX-A/EOxElements/commit/fb71e55480435583a094ef104b5ff0ce8385a4cb))
* Geozarr use visualization_range for presetting the range default if available, use valid_range for eligible min/max which was available up to now ([#2701](https://github.com/EOX-A/EOxElements/issues/2701)) ([7cd83cb](https://github.com/EOX-A/EOxElements/commit/7cd83cba7d138a01d40d3a54df662327cd4a4cb2))

## [2.12.0](https://github.com/EOX-A/EOxElements/compare/map-v2.11.0...map-v2.12.0) (2026-12-01)


### Features

* Globe atmosphere and stars options, scale line and mouse position in 3D ([#2688](https://github.com/EOX-A/EOxElements/issues/2688)) ([0f3b142](https://github.com/EOX-A/EOxElements/commit/0f3b142fc0fccf8e1ff4700de324341305d2474f))


### Bug Fixes

* Destroy the globe when leaving globe mode ([#2676](https://github.com/EOX-A/EOxElements/issues/2676)) ([95314e6](https://github.com/EOX-A/EOxElements/commit/95314e61a1bee2cfccfee944f4bdbd5d9686bb9d))
* Mirror OL tile loading on the globe ([#2669](https://github.com/EOX-A/EOxElements/issues/2669)) ([531215c](https://github.com/EOX-A/EOxElements/commit/531215cd178329b31ac7afedb912af6899547a5b))
* OL styles translation on the globe ([#2683](https://github.com/EOX-A/EOxElements/issues/2683)) ([9184258](https://github.com/EOX-A/EOxElements/commit/9184258449e850ebdd4ad8a70a46f0fdab77f8da))
* Return the visible extent from lonLatExtent in globe mode ([#2664](https://github.com/EOX-A/EOxElements/issues/2664)) ([2bcd076](https://github.com/EOX-A/EOxElements/commit/2bcd0768c66f5648a7629700d44a76c2ec2a49a2))
* Sync source changes and addOrUpdateLayer to the globe ([#2665](https://github.com/EOX-A/EOxElements/issues/2665)) ([cafbcaa](https://github.com/EOX-A/EOxElements/commit/cafbcaa71a08392cb7ea61e4fb9110babc583212))

## [2.11.0](https://github.com/EOX-A/EOxElements/compare/map-v2.10.0...map-v2.11.0) (2026-11-24)


### Features

* Standardize user activity events across EOxElements ([#2648](https://github.com/EOX-A/EOxElements/issues/2648)) ([37643fc](https://github.com/EOX-A/EOxElements/commit/37643fcc119cb82fe564be6b7716acf4d7952eb6))


### Bug Fixes

* GeoZarr initial style variable race condition and support minmax range slider format ([#2685](https://github.com/EOX-A/EOxElements/issues/2685)) ([d191c4b](https://github.com/EOX-A/EOxElements/commit/d191c4b8b68e311aa51a9dcb8f13b6516ffa51bb))
* Geozarr range rounding and legend tick format ([#2686](https://github.com/EOX-A/EOxElements/issues/2686)) ([f2ed9d3](https://github.com/EOX-A/EOxElements/commit/f2ed9d37e0fb93c996d2e5bcab6321af1921ee1e))
* Render GeoZarr and parameterized WMS layers on 3D globe ([#2680](https://github.com/EOX-A/EOxElements/issues/2680)) ([79e0398](https://github.com/EOX-A/EOxElements/commit/79e0398065f249402c24b13fd8cf2cd91f9a79e9))


### Dependencies

* The following workspace dependencies were updated
  * dependencies
    * @eox/elements-utils bumped from ^1.2.0 to ^1.3.0

## [2.10.0](https://github.com/EOX-A/EOxElements/compare/map-v2.9.0...map-v2.10.0) (2026-11-09)


### Features

* Support for 3D globe storytelling tours ([#2444](https://github.com/EOX-A/EOxElements/issues/2444)) ([c9f5cea](https://github.com/EOX-A/EOxElements/commit/c9f5cea6ec3efb8b74c864f1634ff6e9f1fbd99e))

## [2.9.0](https://github.com/EOX-A/EOxElements/compare/map-v2.8.3...map-v2.9.0) (2026-11-04)


### Features

* Native GeoTIFF rendering and select interactions in globe mode ([#2630](https://github.com/EOX-A/EOxElements/issues/2630)) ([5d7a5c0](https://github.com/EOX-A/EOxElements/commit/5d7a5c0d80275d76b2896f891cb36ca5b6cbc554))

## [2.8.3](https://github.com/EOX-A/EOxElements/compare/map-v2.8.2...map-v2.8.3) (2026-10-26)


### Bug Fixes

* Eval warning fix ([#2617](https://github.com/EOX-A/EOxElements/issues/2617)) ([617a557](https://github.com/EOX-A/EOxElements/commit/617a5574022948ef6007728ffcff53436aee68cc))

## [2.8.2](https://github.com/EOX-A/EOxElements/compare/map-v2.8.1...map-v2.8.2) (2026-10-20)


### Bug Fixes

* Allow GeoZarr time settings ([#2605](https://github.com/EOX-A/EOxElements/issues/2605)) ([bcf9388](https://github.com/EOX-A/EOxElements/commit/bcf9388eff74f28acb0f83b1435c5d63fbceac31))

## [2.8.1](https://github.com/EOX-A/EOxElements/compare/map-v2.8.0...map-v2.8.1) (2026-10-15)


### Bug Fixes

* Alternative update without setting up or checking the zarr layer ([#2555](https://github.com/EOX-A/EOxElements/issues/2555)) ([7f24b7b](https://github.com/EOX-A/EOxElements/commit/7f24b7b04690e3b22707ccb7f967c1d3c8a33ef6))

## [2.8.0](https://github.com/EOX-A/EOxElements/compare/map-v2.7.2...map-v2.8.0) (2026-09-28)


### Features

* GeoZarr source initialization and layer setup ([#2498](https://github.com/EOX-A/EOxElements/issues/2498)) ([4961397](https://github.com/EOX-A/EOxElements/commit/4961397d066d95aed2fd039f1ec24cb13de2bbe4))


### Bug Fixes

* Support map syncing across shadow DOM boundaries via global registry ([#2543](https://github.com/EOX-A/EOxElements/issues/2543)) ([b25222b](https://github.com/EOX-A/EOxElements/commit/b25222b4105d302a6baf77c8686e930431a3cd03))

## [2.7.2](https://github.com/EOX-A/EOxElements/compare/map-v2.7.1...map-v2.7.2) (2026-08-07)


### Bug Fixes

* Robust FlatGeoBuf bbox calculation for poles and antimeridian crossings ([#2474](https://github.com/EOX-A/EOxElements/issues/2474)) ([382d8c7](https://github.com/EOX-A/EOxElements/commit/382d8c7c93fcd6cc48637ddddcaf6825c6401da6))

## [2.7.1](https://github.com/EOX-A/EOxElements/compare/map-v2.7.0...map-v2.7.1) (2026-07-20)


### Bug Fixes

* EoxLayer type declaration ([#2430](https://github.com/EOX-A/EOxElements/issues/2430)) ([deb724d](https://github.com/EOX-A/EOxElements/commit/deb724d3784f91ed0eaf3e9e08fd08aa0ad985e0))

## [2.7.0](https://github.com/EOX-A/EOxElements/compare/map-v2.6.1...map-v2.7.0) (2026-06-18)


### Features

* Update wms and wmts params by layercontrol config change ([#2381](https://github.com/EOX-A/EOxElements/issues/2381)) ([b24111c](https://github.com/EOX-A/EOxElements/commit/b24111cd227933c7bb8d712355d4a1ce79493307))

## [2.6.1](https://github.com/EOX-A/EOxElements/compare/map-v2.6.0...map-v2.6.1) (2026-06-15)


### Bug Fixes

* Clear duplicate select (click & hover) highlights ([#2397](https://github.com/EOX-A/EOxElements/issues/2397)) ([1ce97ee](https://github.com/EOX-A/EOxElements/commit/1ce97eea10792d2f8531b8c57b6a6f7b2b721b12))
* Hide attribution control when empty ([#2396](https://github.com/EOX-A/EOxElements/issues/2396)) ([2a52afa](https://github.com/EOX-A/EOxElements/commit/2a52afa1bd60b2547a148abd03c6b60da7af0dfd))

## [2.6.0](https://github.com/EOX-A/EOxElements/compare/map-v2.5.1...map-v2.6.0) (2026-05-21)


### Features

* Support inline GeoJSON features in Vector sources ([#2350](https://github.com/EOX-A/EOxElements/issues/2350)) ([b08e701](https://github.com/EOX-A/EOxElements/commit/b08e7013640d2194003f44a918a70382978a265a))

## [2.5.1](https://github.com/EOX-A/EOxElements/compare/map-v2.5.0...map-v2.5.1) (2026-05-19)


### Bug Fixes

* Avoid duplicate vector source loads from `EOxSelectInteraction` ([#2328](https://github.com/EOX-A/EOxElements/issues/2328)) ([64daece](https://github.com/EOX-A/EOxElements/commit/64daececf93af200571065e64cf26d683478cfda))

## [2.5.0](https://github.com/EOX-A/EOxElements/compare/map-v2.4.0...map-v2.5.0) (2026-05-05)


### Features

* Support stringified JSON for attributes ([#2304](https://github.com/EOX-A/EOxElements/issues/2304)) ([f30e5b0](https://github.com/EOX-A/EOxElements/commit/f30e5b07730ba10acb1b07237856e9675c2faf67))

## [2.4.0](https://github.com/EOX-A/EOxElements/compare/map-v2.3.0...map-v2.4.0) (2026-04-30)


### Features

* Controls layout and resize handling ([#2267](https://github.com/EOX-A/EOxElements/issues/2267)) ([c1b563c](https://github.com/EOX-A/EOxElements/commit/c1b563c0545f58b91b4204777509342099a5fac9))


### Bug Fixes

* Allow tooltip to appear outside the map container ([#2244](https://github.com/EOX-A/EOxElements/issues/2244)) ([138423d](https://github.com/EOX-A/EOxElements/commit/138423d5ae4cb6d93572c8abd0a7bbbb46bd255b))
* Fetch the XYZ layer's url from _updatedUrl if existing ([#2268](https://github.com/EOX-A/EOxElements/issues/2268)) ([fc9b6a5](https://github.com/EOX-A/EOxElements/commit/fc9b6a5e216bd184cff7688d2417346f6cfdb404))
* **style:** Css variable for comparison slider background ([#2287](https://github.com/EOX-A/EOxElements/issues/2287)) ([6bbf194](https://github.com/EOX-A/EOxElements/commit/6bbf194bda36f81ef70cb0f1105d3b81222a2fd1))
* Use animationOptions config for fitting drawn features ([#2291](https://github.com/EOX-A/EOxElements/issues/2291)) ([3168c7d](https://github.com/EOX-A/EOxElements/commit/3168c7d4ebead6f8bf00c164a4df83acc31842e8))
* ZoomExtent and sync race condition ([#2285](https://github.com/EOX-A/EOxElements/issues/2285)) ([f845e22](https://github.com/EOX-A/EOxElements/commit/f845e22fbcc0e80ad378cac0433bc5d494d6fcbc))

## [2.3.0](https://github.com/EOX-A/EOxElements/compare/map-v2.2.0...map-v2.3.0) (2026-03-10)


### Features

* 3d globe LOD option ([#2145](https://github.com/EOX-A/EOxElements/issues/2145)) ([af77a6c](https://github.com/EOX-A/EOxElements/commit/af77a6caca5cf23fc02ce61f529dbf1742c1878f))
* 3d globe terrain option ([#2136](https://github.com/EOX-A/EOxElements/issues/2136)) ([67b36dc](https://github.com/EOX-A/EOxElements/commit/67b36dc61137f067a18ad3cb2e9302f0f683b56c))


### Bug Fixes

* Update WebGLTile styles on layer update ([#2177](https://github.com/EOX-A/EOxElements/issues/2177)) ([30fbc86](https://github.com/EOX-A/EOxElements/commit/30fbc863f91a3e74df037da845c47269d9fdae7d))

## [2.2.0](https://github.com/EOX-A/EOxElements/compare/map-v2.1.0...map-v2.2.0) (2026-02-27)


### Features

* Support url as array in flatgeobuf ([#2124](https://github.com/EOX-A/EOxElements/issues/2124)) ([0169da2](https://github.com/EOX-A/EOxElements/commit/0169da272e418aa8a80911b52d9a4db8350bce50))


### Bug Fixes

* Preserve user-provided dimensions in WMTSCapabilities source ([#2161](https://github.com/EOX-A/EOxElements/issues/2161)) ([a6f909d](https://github.com/EOX-A/EOxElements/commit/a6f909d5bde6bf6f9ab58bce114ff298d1c9fcb8))

## [2.1.0](https://github.com/EOX-A/EOxElements/compare/map-v2.0.3...map-v2.1.0) (2026-02-11)


### Features

* 3D globe controls ([#2101](https://github.com/EOX-A/EOxElements/issues/2101)) ([de70738](https://github.com/EOX-A/EOxElements/commit/de7073884d9abd4e384e3ba8df3412f7b7cd82c9))
* 3D support (basic) for vector styles ([#2121](https://github.com/EOX-A/EOxElements/issues/2121)) ([c52a363](https://github.com/EOX-A/EOxElements/commit/c52a363c4b6cf6ff42554fdf88eb2889b497ddff))
* GeoZarr source ([#2040](https://github.com/EOX-A/EOxElements/issues/2040)) ([2cf0da6](https://github.com/EOX-A/EOxElements/commit/2cf0da609905f55ba8d7e154d5bd23fc2b157429))

## [2.0.3](https://github.com/EOX-A/EOxElements/compare/map-v2.0.2...map-v2.0.3) (2026-01-21)


### Bug Fixes

* Support tooltip mouse event coordinates for vector layers  ([#2074](https://github.com/EOX-A/EOxElements/issues/2074)) ([0c1ce04](https://github.com/EOX-A/EOxElements/commit/0c1ce04cb0a281cd53a31ce52b281f510d2c43db))

## [2.0.2](https://github.com/EOX-A/EOxElements/compare/map-v2.0.1...map-v2.0.2) (2025-12-23)


### Bug Fixes

* Filter out group layers in globe initialization ([#2041](https://github.com/EOX-A/EOxElements/issues/2041)) ([e20a822](https://github.com/EOX-A/EOxElements/commit/e20a82212eb0de10870ffb2d2cd97b57a819d5b7))
* Vector layer projection handling ([#2028](https://github.com/EOX-A/EOxElements/issues/2028)) ([0245b52](https://github.com/EOX-A/EOxElements/commit/0245b52bce213212d6c66b429464ca984c188123))

## [2.0.1](https://github.com/EOX-A/EOxElements/compare/map-v2.0.0...map-v2.0.1) (2025-12-15)


### Bug Fixes

* **deps:** Don't overwrite plugin bundle ([#2005](https://github.com/EOX-A/EOxElements/issues/2005)) ([c0e5e35](https://github.com/EOX-A/EOxElements/commit/c0e5e35f8ae7d9a1d6f3bd708e848ae77847f746))

## [2.0.0](https://github.com/EOX-A/EOxElements/compare/map-v1.26.3...map-v2.0.0) (2025-12-13)


### ⚠ BREAKING CHANGES

* export helper methods separately ([#1987](https://github.com/EOX-A/EOxElements/issues/1987))
* reverse layer order ([#1977](https://github.com/EOX-A/EOxElements/issues/1977))

### Features

* Globe view ([#1881](https://github.com/EOX-A/EOxElements/issues/1881)) ([476e64e](https://github.com/EOX-A/EOxElements/commit/476e64e197e69998c3091be4a95865384e93be98))
* New `layerschanged` event ([#2001](https://github.com/EOX-A/EOxElements/issues/2001)) ([00390f0](https://github.com/EOX-A/EOxElements/commit/00390f08e8da58a54e35a220c476c1c9523cc2bb))
* Reverse layer order ([#1977](https://github.com/EOX-A/EOxElements/issues/1977)) ([9cc494d](https://github.com/EOX-A/EOxElements/commit/9cc494dd7740f78b303d842472fb2b86fb89632a))
* Serialize layers allowing objects, functions, dates etc. ([#1988](https://github.com/EOX-A/EOxElements/issues/1988)) ([e37db3d](https://github.com/EOX-A/EOxElements/commit/e37db3d792120f2f2d7942aa3496a0a3a2908eb7))


### Bug Fixes

* Check if tooltip element is already defined ([#2003](https://github.com/EOX-A/EOxElements/issues/2003)) ([3d8ffea](https://github.com/EOX-A/EOxElements/commit/3d8ffea4fd9f3aa894dd7ca6fcd53136f431e16d))
* Properly define helper functions as methods ([#1996](https://github.com/EOX-A/EOxElements/issues/1996)) ([5d123f9](https://github.com/EOX-A/EOxElements/commit/5d123f931291f5ae68a8e5d6cb8eccce71001c46))
* **style:** Set default map container height to 100% ([20b5d41](https://github.com/EOX-A/EOxElements/commit/20b5d417f822184bb002b81a5b02cf38cb584151))


### Miscellaneous Chores

* Export helper methods separately ([#1987](https://github.com/EOX-A/EOxElements/issues/1987)) ([376d77d](https://github.com/EOX-A/EOxElements/commit/376d77de149b971ba8168d3b7a5de0ca26710caa))

## [1.26.3](https://github.com/EOX-A/EOxElements/compare/map-v1.26.2...map-v1.26.3) (2025-11-20)


### Bug Fixes

* Determine correct projection from features at getProj ([#1959](https://github.com/EOX-A/EOxElements/issues/1959)) ([9cfc412](https://github.com/EOX-A/EOxElements/commit/9cfc4126b90f4d707f04242942c17159a848b399))

## [1.26.2](https://github.com/EOX-A/EOxElements/compare/map-v1.26.1...map-v1.26.2) (2025-11-10)


### Bug Fixes

* Add getter for EOxMap zoomExtent ([#1915](https://github.com/EOX-A/EOxElements/issues/1915)) ([496182d](https://github.com/EOX-A/EOxElements/commit/496182dc3165fd7c22716cfeea1a76c35252b4a0))

## [1.26.1](https://github.com/EOX-A/EOxElements/compare/map-v1.26.0...map-v1.26.1) (2025-10-30)


### Bug Fixes

* Support FlatGeoBuf layers with different projection of map view and data itself ([#1895](https://github.com/EOX-A/EOxElements/issues/1895)) ([23d32bd](https://github.com/EOX-A/EOxElements/commit/23d32bddb284c10c9b98d3c667a53ca72ccbeba3))

## [1.26.0](https://github.com/EOX-A/EOxElements/compare/map-v1.25.0...map-v1.26.0) (2025-09-22)


### Features

* Coordinates, feature info (WMS) and data extraction (WebGL) for tooltips ([#1718](https://github.com/EOX-A/EOxElements/issues/1718)) ([e2bb103](https://github.com/EOX-A/EOxElements/commit/e2bb10328e606e76acae70f33e8bccac7d36f3aa))

## [1.25.0](https://github.com/EOX-A/EOxElements/compare/map-v1.24.2...map-v1.25.0) (2025-08-05)


### Features

* Mapbox style layers ([#1803](https://github.com/EOX-A/EOxElements/issues/1803)) ([2dda494](https://github.com/EOX-A/EOxElements/commit/2dda494592a00158b24983f63c35bf0267509560))

## [1.24.2](https://github.com/EOX-A/EOxElements/compare/map-v1.24.1...map-v1.24.2) (2025-07-29)


### Bug Fixes

* **deps:** Update elements-utils package ([#1797](https://github.com/EOX-A/EOxElements/issues/1797)) ([b0d4758](https://github.com/EOX-A/EOxElements/commit/b0d4758d1499480a77ccd4015827a76a9920553e))

## [1.24.1](https://github.com/EOX-A/EOxElements/compare/map-v1.24.0...map-v1.24.1) (2025-07-21)


### Bug Fixes

* Hard-coded projection for features ([#1781](https://github.com/EOX-A/EOxElements/issues/1781)) ([58d8214](https://github.com/EOX-A/EOxElements/commit/58d82145e704b3b7163bf28b7e2553fd0ba1c1fe))

## [1.24.0](https://github.com/EOX-A/EOxElements/compare/map-v1.23.0...map-v1.24.0) (2025-07-16)


### Features

* Cluster source and cluster-explode interaction ([#1758](https://github.com/EOX-A/EOxElements/issues/1758)) ([4349a95](https://github.com/EOX-A/EOxElements/commit/4349a95db07fd6ea603826241c159fe52afcbd78))

## [1.23.0](https://github.com/EOX-A/EOxElements/compare/map-v1.22.0...map-v1.23.0) (2025-07-15)


### Features

* Support custom tooltips ([#1761](https://github.com/EOX-A/EOxElements/issues/1761)) ([1d06aa7](https://github.com/EOX-A/EOxElements/commit/1d06aa75ab52e69fab0d33381a5ac566eaad41c3))


### Bug Fixes

* Config with preventScroll causing unwanted dragging ([#1766](https://github.com/EOX-A/EOxElements/issues/1766)) ([5f0a880](https://github.com/EOX-A/EOxElements/commit/5f0a88091ee898458363486f0914089c4c954a0c))
* Optimize config setter to not cause triggers for each property ([#1767](https://github.com/EOX-A/EOxElements/issues/1767)) ([0acba08](https://github.com/EOX-A/EOxElements/commit/0acba0803557e6821c3d4f0b3c54da7899b6554e))
* Show select overlay also on feature borders ([#1763](https://github.com/EOX-A/EOxElements/issues/1763)) ([f766b3d](https://github.com/EOX-A/EOxElements/commit/f766b3d3f29ba293e7dd31946f0d02d1d42b9a3b))

## [1.22.0](https://github.com/EOX-A/EOxElements/compare/map-v1.21.3...map-v1.22.0) (2025-06-30)


### Features

* **style:** Use unified ui package ([#1583](https://github.com/EOX-A/EOxElements/issues/1583)) ([239cdc1](https://github.com/EOX-A/EOxElements/commit/239cdc12d1e792ad77a52b5e8b8e51586e836141))

## [1.21.3](https://github.com/EOX-A/EOxElements/compare/map-v1.21.2...map-v1.21.3) (2025-06-10)


### Bug Fixes

* Min/max zoom was setting the zoom level even when the current min and max level same, which was causing some weird zoom level issue ([#1714](https://github.com/EOX-A/EOxElements/issues/1714)) ([f8cd03d](https://github.com/EOX-A/EOxElements/commit/f8cd03dc61cb9a050e95b0a40d2172dd3ce0e5ef))

## [1.21.2](https://github.com/EOX-A/EOxElements/compare/map-v1.21.1...map-v1.21.2) (2025-05-20)


### Bug Fixes

* Disable zoom in/out buttons when reaching limits ([#1633](https://github.com/EOX-A/EOxElements/issues/1633)) ([0ddca87](https://github.com/EOX-A/EOxElements/commit/0ddca87306d076f038a2f7b4978ccde00ea6dbe8))

## [1.21.1](https://github.com/EOX-A/EOxElements/compare/map-v1.21.0...map-v1.21.1) (2025-05-08)


### Bug Fixes

* Refactor type `EoxLayer` & Generate Layer JSON Schema ([#1615](https://github.com/EOX-A/EOxElements/issues/1615)) ([34dfb3e](https://github.com/EOX-A/EOxElements/commit/34dfb3e717adcb889612712aebf03a94b17e0d67))

## [1.21.0](https://github.com/EOX-A/EOxElements/compare/map-v1.20.0...map-v1.21.0) (2025-04-10)


### Features

* Updated ol package to `10.5.0` ([#1645](https://github.com/EOX-A/EOxElements/issues/1645)) ([76ebcc9](https://github.com/EOX-A/EOxElements/commit/76ebcc94724a4a7a9e695f8885a20eaf307691b6))

## [1.20.0](https://github.com/EOX-A/EOxElements/compare/map-v1.19.4...map-v1.20.0) (2025-03-03)


### Features

* Added new prop to  and ([#1574](https://github.com/EOX-A/EOxElements/issues/1574)) ([dce69d5](https://github.com/EOX-A/EOxElements/commit/dce69d5506a46e430c22c80fbc1a03d0ff2bd541))

## [1.19.4](https://github.com/EOX-A/EOxElements/compare/map-v1.19.3...map-v1.19.4) (2025-02-25)


### Bug Fixes

* Check interactions identifiers when updating a layer ([#1563](https://github.com/EOX-A/EOxElements/issues/1563)) ([95856b6](https://github.com/EOX-A/EOxElements/commit/95856b688eca8157a6d8ae159e478a2f76cc8c9f))

## [1.19.3](https://github.com/EOX-A/EOxElements/compare/map-v1.19.2...map-v1.19.3) (2025-01-30)


### Bug Fixes

* View sync between a visible and a hidden view ([#1406](https://github.com/EOX-A/EOxElements/issues/1406)) ([bd10af9](https://github.com/EOX-A/EOxElements/commit/bd10af930eb5be753fdb7b5a4bb0b80bb1e8a468))

## [1.19.2](https://github.com/EOX-A/EOxElements/compare/map-v1.19.1...map-v1.19.2) (2025-01-22)


### Bug Fixes

* Added fallback to ol uid if no id property is found ([#1488](https://github.com/EOX-A/EOxElements/issues/1488)) ([8e4014d](https://github.com/EOX-A/EOxElements/commit/8e4014da67475f12f01dda44bdb78dba8716dbac))

## [1.19.1](https://github.com/EOX-A/EOxElements/compare/map-v1.19.0...map-v1.19.1) (2025-01-08)


### Bug Fixes

* **deps:** Update elements-utils package ([#1471](https://github.com/EOX-A/EOxElements/issues/1471)) ([5b56ed5](https://github.com/EOX-A/EOxElements/commit/5b56ed50aeda0f0ad7044d3b26d0bcca568dcce4))

## [1.19.0](https://github.com/EOX-A/EOxElements/compare/map-v1.18.0...map-v1.19.0) (2024-12-18)


### Features

* Disable tooltip of select interaction ([#1409](https://github.com/EOX-A/EOxElements/issues/1409)) ([23e5297](https://github.com/EOX-A/EOxElements/commit/23e529768f1e04a662f009ade1f5967918514d2a))


### Bug Fixes

* Cursor-change after layer-interaction update ([#1434](https://github.com/EOX-A/EOxElements/issues/1434)) ([3bc9d95](https://github.com/EOX-A/EOxElements/commit/3bc9d959d6dd156355cca3903e7023182ba78828))

## [1.18.0](https://github.com/EOX-A/EOxElements/compare/map-v1.17.0...map-v1.18.0) (2024-11-12)


### Features

* Add hover interaction pointer cursor (alternative) ([#1348](https://github.com/EOX-A/EOxElements/issues/1348)) ([41ea65a](https://github.com/EOX-A/EOxElements/commit/41ea65a4e53a33dbf8ea016257ef077765798d4e))


### Bug Fixes

* Properly remove interaction on layer update ([#1360](https://github.com/EOX-A/EOxElements/issues/1360)) ([eaf9384](https://github.com/EOX-A/EOxElements/commit/eaf9384a244f98e39739f445a57e871335d57676))

## [1.17.0](https://github.com/EOX-A/EOxElements/compare/map-v1.16.2...map-v1.17.0) (2024-11-07)


### Features

* Build and include element's type declarations ([#1353](https://github.com/EOX-A/EOxElements/issues/1353)) ([f17166e](https://github.com/EOX-A/EOxElements/commit/f17166e292ce546a2ff45433a05248330eb63713))

## [1.16.2](https://github.com/EOX-A/EOxElements/compare/map-v1.16.1...map-v1.16.2) (2024-11-04)


### Bug Fixes

* Keep selectLayer activation state in change listener ([#1334](https://github.com/EOX-A/EOxElements/issues/1334)) ([543282e](https://github.com/EOX-A/EOxElements/commit/543282e1b0af4d40ad12c57bbffaef05a5ea0b47))

## [1.16.1](https://github.com/EOX-A/EOxElements/compare/map-v1.16.0...map-v1.16.1) (2024-10-17)


### Bug Fixes

* Layer order stability insided group layers ([#1321](https://github.com/EOX-A/EOxElements/issues/1321)) ([95fef59](https://github.com/EOX-A/EOxElements/commit/95fef5941fd98fdf4ac82f0cdc6ca674af3389f7))

## [1.16.0](https://github.com/EOX-A/EOxElements/compare/map-v1.15.0...map-v1.16.0) (2024-10-17)


### Features

* **build:** Provide un-bundled element by default (bundled version still available in dist folder) ([#1065](https://github.com/EOX-A/EOxElements/issues/1065)) ([333e324](https://github.com/EOX-A/EOxElements/commit/333e324def0354992fadd4640fc2ee9b72a545b4))

## [1.15.0](https://github.com/EOX-A/EOxElements/compare/map-v1.14.0...map-v1.15.0) (2024-10-08)


### Features

* FlatGeoBuf source ([#1298](https://github.com/EOX-A/EOxElements/issues/1298)) ([3f59636](https://github.com/EOX-A/EOxElements/commit/3f5963675deab91c124b7a6770feaffff83dff6e))

## [1.14.0](https://github.com/EOX-A/EOxElements/compare/map-v1.13.1...map-v1.14.0) (2024-10-01)


### Features

* Refactor and convert code from `ts` to `js` ([#1206](https://github.com/EOX-A/EOxElements/issues/1206)) ([e417b3f](https://github.com/EOX-A/EOxElements/commit/e417b3f65373824b68d3ece327e2952100dd90e7))

## [1.13.1](https://github.com/EOX-A/EOxElements/compare/map-v1.13.0...map-v1.13.1) (2024-09-23)


### Bug Fixes

* Update maps tiles url to public domain ([#1262](https://github.com/EOX-A/EOxElements/issues/1262)) ([3f57038](https://github.com/EOX-A/EOxElements/commit/3f570381472beb3d93656958d818eece4084ef65))

## [1.13.0](https://github.com/EOX-A/EOxElements/compare/map-v1.12.0...map-v1.13.0) (2024-08-12)


### Features

* Optionally add extent to registerProjection function ([#1205](https://github.com/EOX-A/EOxElements/issues/1205)) ([cbfc366](https://github.com/EOX-A/EOxElements/commit/cbfc366d5c035503098f0e5ddfbd21c1d489933e))

## [1.12.0](https://github.com/EOX-A/EOxElements/compare/map-v1.11.2...map-v1.12.0) (2024-08-06)


### Features

* Highlight and animate feature(s) by ID ([#1176](https://github.com/EOX-A/EOxElements/issues/1176)) ([1f95016](https://github.com/EOX-A/EOxElements/commit/1f9501632f00d087473a8deb2435154742f236d2))
* Loading indicator map control ([#1173](https://github.com/EOX-A/EOxElements/issues/1173)) ([fb727d3](https://github.com/EOX-A/EOxElements/commit/fb727d3fb585216656b9201602fd8de322cc460d))
* LonLatCenter & lonLatExtent ([#1181](https://github.com/EOX-A/EOxElements/issues/1181)) ([0a154db](https://github.com/EOX-A/EOxElements/commit/0a154db770d262e6ccbb42b786cc2a8d8a5c754f))

## [1.11.2](https://github.com/EOX-A/EOxElements/compare/map-v1.11.1...map-v1.11.2) (2024-07-31)


### Bug Fixes

* Issue of layer groups not removing all previous layers ([#1161](https://github.com/EOX-A/EOxElements/issues/1161)) ([e888a61](https://github.com/EOX-A/EOxElements/commit/e888a61c93aafaa73f1130e00b3ab606986407a4))

## [1.11.1](https://github.com/EOX-A/EOxElements/compare/map-v1.11.0...map-v1.11.1) (2024-07-30)


### Bug Fixes

* Layer update of group layers ([#1147](https://github.com/EOX-A/EOxElements/issues/1147)) ([5f44bc0](https://github.com/EOX-A/EOxElements/commit/5f44bc0aaaa7b003923f6d51d89ad882bb0fb324))

## [1.11.0](https://github.com/EOX-A/EOxElements/compare/map-v1.10.1...map-v1.11.0) (2024-07-29)


### Dependency upgrade

* **deps:** Upgrade `ol` to version `10.0.0` ([#1141](https://github.com/EOX-A/EOxElements/pull/1141)) ([a594d2d](https://github.com/EOX-A/EOxElements/commit/a594d2df80702225afa5836be43f388bb6c0362c))

## [1.10.1](https://github.com/EOX-A/EOxElements/compare/map-v1.10.0...map-v1.10.1) (2024-07-23)


### Bug Fixes

* **deps:** Support `ol` version `9.2.5-dev.1719634408469` ([#1077](https://github.com/EOX-A/EOxElements/issues/1077)) ([de6cef1](https://github.com/EOX-A/EOxElements/commit/de6cef114ca47c9cd38b514a2ac25476d78d9182))

## [1.10.0](https://github.com/EOX-A/EOxElements/compare/map-v1.9.3...map-v1.10.0) (2024-07-18)


### Features

* Allow passing an eox-map DOM element to `sync` property ([#1106](https://github.com/EOX-A/EOxElements/issues/1106)) ([0fd08ae](https://github.com/EOX-A/EOxElements/commit/0fd08ae3a1b363968b4aeeb4a6ff3e1bce8350b2))
* Enable/disable compare ([#1100](https://github.com/EOX-A/EOxElements/issues/1100)) ([c7ee092](https://github.com/EOX-A/EOxElements/commit/c7ee09211ab279eb26f898f4f93f964f84d7bf04))


### Bug Fixes

* Height of compare container ([#1099](https://github.com/EOX-A/EOxElements/issues/1099)) ([8a77926](https://github.com/EOX-A/EOxElements/commit/8a77926a6737ff10ee046f109366bc31a190e465))

## [1.9.3](https://github.com/EOX-A/EOxElements/compare/map-v1.9.2...map-v1.9.3) (2024-07-04)


### Bug Fixes

* Unmanaged Styles ([#1078](https://github.com/EOX-A/EOxElements/issues/1078)) ([be75396](https://github.com/EOX-A/EOxElements/commit/be75396f9cf90f31a4a872794c02789a598b1086))

## [1.9.2](https://github.com/EOX-A/EOxElements/compare/map-v1.9.1...map-v1.9.2) (2024-07-01)


### Features

* WMTS Tile Grid & Source Projections ([#1046](https://github.com/EOX-A/EOxElements/issues/1046)) ([d613bd1](https://github.com/EOX-A/EOxElements/commit/d613bd1fb64c4d5adeefa827998a8b13667c3341))

## [1.9.1](https://github.com/EOX-A/EOxElements/compare/map-v1.9.0...map-v1.9.1) (2024-06-25)


### Bug Fixes

* Order of format, layer and source import ([#1056](https://github.com/EOX-A/EOxElements/issues/1056)) ([56c19c5](https://github.com/EOX-A/EOxElements/commit/56c19c53af15f3c29c4ccd465b6bcb91a6640937))

## [1.9.0](https://github.com/EOX-A/EOxElements/compare/map-v1.8.2...map-v1.9.0) (2024-06-17)


### Features

* Emit mapmounted event ([#1007](https://github.com/EOX-A/EOxElements/issues/1007)) ([9bdb5aa](https://github.com/EOX-A/EOxElements/commit/9bdb5aa4908082262b983d8b6e8f2167e2d763b0))
* Format options ([#1006](https://github.com/EOX-A/EOxElements/issues/1006)) ([cab9b1e](https://github.com/EOX-A/EOxElements/commit/cab9b1e03f9a64d73b041103d23cf2257257c161))


### Bug Fixes

* Update ol version and style test ([#987](https://github.com/EOX-A/EOxElements/issues/987)) ([5475125](https://github.com/EOX-A/EOxElements/commit/5475125ae7e280550f8ab90e18cad011d478579e))

## [1.8.2](https://github.com/EOX-A/EOxElements/compare/map-v1.8.1...map-v1.8.2) (2024-05-16)


### Bug Fixes

* Prevent reaction to undefined zoom ([#961](https://github.com/EOX-A/EOxElements/issues/961)) ([4dcb512](https://github.com/EOX-A/EOxElements/commit/4dcb512eac3acf6b73d1cff09d4ad2c3c475a70c))

## [1.8.1](https://github.com/EOX-A/EOxElements/compare/map-v1.8.0...map-v1.8.1) (2024-05-16)


### Miscellaneous Chores

* Revert non-working parts of config extraction ([5b622cc](https://github.com/EOX-A/EOxElements/commit/5b622cc836bd0863e687111489ed9f16cef86360))

## [1.8.0](https://github.com/EOX-A/EOxElements/compare/map-v1.7.0...map-v1.8.0) (2024-05-15) - DEPRECATED


### Features

* Improved vanilla ol map config export ([#944](https://github.com/EOX-A/EOxElements/issues/944)) ([ba20a5f](https://github.com/EOX-A/EOxElements/commit/ba20a5fbe41550023f002df96c8a7f919527b597))

## [1.7.0](https://github.com/EOX-A/EOxElements/compare/map-v1.6.1...map-v1.7.0) (2024-05-08)


### Features

* Config getter transforming native OL state ([#926](https://github.com/EOX-A/EOxElements/issues/926)) ([14c81de](https://github.com/EOX-A/EOxElements/commit/14c81deb77ac776e549d885d52e6fcabd0913bf8))
* Map animations via properties ([#922](https://github.com/EOX-A/EOxElements/issues/922)) ([d7eff90](https://github.com/EOX-A/EOxElements/commit/d7eff901af9ae530811392bf63d35bc6f9de5241))

## [1.6.1](https://github.com/EOX-A/EOxElements/compare/map-v1.6.0...map-v1.6.1) (2024-04-10)


### Miscellaneous Chores

* **deps:** Update ol-stac package ([#845](https://github.com/EOX-A/EOxElements/issues/845)) ([53f3c12](https://github.com/EOX-A/EOxElements/commit/53f3c1274f675f4377abf80df75e83327fe8ec20))

## [1.6.0](https://github.com/EOX-A/EOxElements/compare/map-v1.5.1...map-v1.6.0) (2024-04-08)


### Features

* Delayed location popup for geolocation ([#825](https://github.com/EOX-A/EOxElements/issues/825)) ([f9e5481](https://github.com/EOX-A/EOxElements/commit/f9e5481658605fd7ee1d886998e97b12ea55165d))


### Bug Fixes

* Update internal `_jsonDefinition` ([#823](https://github.com/EOX-A/EOxElements/issues/823)) ([65326f0](https://github.com/EOX-A/EOxElements/commit/65326f0211e2b2092873833d6e27dbbe7fb87eaf))

## [1.5.1](https://github.com/EOX-A/EOxElements/compare/map-v1.5.0...map-v1.5.1) (2024-04-02)


### Bug Fixes

* Update default geolocation control icon ([#802](https://github.com/EOX-A/EOxElements/issues/802)) ([4119da7](https://github.com/EOX-A/EOxElements/commit/4119da7054e0f7dbc4b90c100897672b2933cc1b))

## [1.5.0](https://github.com/EOX-A/EOxElements/compare/map-v1.4.0...map-v1.5.0) (2024-03-25)


### Features

* Custom WMTSCapabilities Source ([#767](https://github.com/EOX-A/EOxElements/issues/767)) ([0186a4f](https://github.com/EOX-A/EOxElements/commit/0186a4f46ade37b4cc105b8bfbc81cd0cf15eeb7))
* Geolocation control ([#769](https://github.com/EOX-A/EOxElements/issues/769)) ([10ae84b](https://github.com/EOX-A/EOxElements/commit/10ae84b4f9687e575df05c52fbdb15a23f80c3c9))


### Bug Fixes

* Add fallback values if config properties are not defined ([#772](https://github.com/EOX-A/EOxElements/issues/772)) ([e6fd179](https://github.com/EOX-A/EOxElements/commit/e6fd179e270db509e988d6da5f807e9bc767498d))

## [1.4.0](https://github.com/EOX-A/EOxElements/compare/map-v1.3.0...map-v1.4.0) (2024-03-13)


### Features

* Switch projections & allow advanced projections ([#730](https://github.com/EOX-A/EOxElements/issues/730)) ([6a1a544](https://github.com/EOX-A/EOxElements/commit/6a1a544514eb6776895eee3a2a8d510521f052b3))


### Bug Fixes

* Refresh source of VectorLayer after projection change ([#733](https://github.com/EOX-A/EOxElements/issues/733)) ([4947ec8](https://github.com/EOX-A/EOxElements/commit/4947ec822db8535b45bbf7b5a3bfa686502694ca))

## [1.3.0](https://github.com/EOX-A/EOxElements/compare/map-v1.2.0...map-v1.3.0) (2024-02-26)


### Features

* Feature editor with shape upload and drag&drop ([#649](https://github.com/EOX-A/EOxElements/issues/649)) ([c21eaf6](https://github.com/EOX-A/EOxElements/commit/c21eaf658217a642f54982dfb1d094d1b8da0bf8))

### Miscellaneous Chores

* Update ol versions to ^9.0.0 ([#689](https://github.com/EOX-A/EOxElements/issues/689)) ([71acb56](https://github.com/EOX-A/EOxElements/commit/71acb560fa99a15688519af0256e6c8c4a2882da))

## [1.2.0](https://github.com/EOX-A/EOxElements/compare/map-v1.1.1...map-v1.2.0) (2024-01-19)


### Features

* Accidental scrolling prevention via `preventScroll ` property / `prevent-scroll` attribute ([#569](https://github.com/EOX-A/EOxElements/issues/569)) ([89a6878](https://github.com/EOX-A/EOxElements/commit/89a68788edf0c65ed8cfeb973337e06d694506a8))


### Bug Fixes

* Consider active inside listener ([#593](https://github.com/EOX-A/EOxElements/issues/593)) ([bf3bb77](https://github.com/EOX-A/EOxElements/commit/bf3bb773696b671c12c89297e097377081141aaf))

## [1.1.1](https://github.com/EOX-A/EOxElements/compare/map-v1.1.0...map-v1.1.1) (2024-01-16)


### Bug Fixes

* Check if overlay was already instantiated before creating a new one ([#571](https://github.com/EOX-A/EOxElements/issues/571)) ([3349e99](https://github.com/EOX-A/EOxElements/commit/3349e996619c059c419e15a087275fa7a7f9aad4))
* Keep tooltip visible if not emitted by pointermove ([#579](https://github.com/EOX-A/EOxElements/issues/579)) ([8f7d9d2](https://github.com/EOX-A/EOxElements/commit/8f7d9d293f828686b4b4f7c1cfb843a3f960bcbb))

## [1.1.0](https://github.com/EOX-A/EOxElements/compare/map-v1.0.0...map-v1.1.0) (2023-12-21)


### Features

* Pass selection feature as second argument to tooltip `propertyTransform` function ([#544](https://github.com/EOX-A/EOxElements/issues/544)) ([7255643](https://github.com/EOX-A/EOxElements/commit/7255643fefbb33f5ecb9794fb93d6c9b06db7ff8))

## [1.0.0](https://github.com/EOX-A/EOxElements/compare/map-v0.11.0...map-v1.0.0) (2023-12-14)


### ⚠ BREAKING CHANGES

* extract advanced layers & sources into separate bundle ([#515](https://github.com/EOX-A/EOxElements/issues/515))

### Features

* External WMS/XYZ layer adding ([#502](https://github.com/EOX-A/EOxElements/issues/502)) ([9b9e005](https://github.com/EOX-A/EOxElements/commit/9b9e0050355276bb3c5450ae0d3a23bfcbafd7ed))
* Extract advanced layers & sources into separate bundle ([#515](https://github.com/EOX-A/EOxElements/issues/515)) ([2ad7893](https://github.com/EOX-A/EOxElements/commit/2ad7893e2d914d775095d8799e0a821b619a9cc9))
* Introduce config object ([#516](https://github.com/EOX-A/EOxElements/issues/516)) ([394b6ea](https://github.com/EOX-A/EOxElements/commit/394b6eac5439e324f6b4a491a5c95915b741e25f))


### Bug Fixes

* Add missing zIndex sync ([#513](https://github.com/EOX-A/EOxElements/issues/513)) ([5052ed8](https://github.com/EOX-A/EOxElements/commit/5052ed8d5419ce307ab192909dbd4d5a9726cf8c))


### Miscellaneous Chores

* Update readme ([8226f97](https://github.com/EOX-A/EOxElements/commit/8226f9781bc3dc969b71358c453866b96f5f2842))

## [0.11.0](https://github.com/EOX-A/EOxElements/compare/map-v0.10.0...map-v0.11.0) (2023-12-07)


### ⚠ BREAKING CHANGES

* introduce reactive properties ([#476](https://github.com/EOX-A/EOxElements/issues/476))

### Features

* Introduce reactive properties ([#476](https://github.com/EOX-A/EOxElements/issues/476)) ([96cf532](https://github.com/EOX-A/EOxElements/commit/96cf532c482e473438f3e8346775c65fa6859234))

## [0.10.0](https://github.com/EOX-A/EOxElements/compare/map-v0.9.1...map-v0.10.0) (2023-11-27)


### ⚠ BREAKING CHANGES

* introduction of new interaction API ([#400](https://github.com/EOX-A/EOxElements/issues/400))

### Features

* Introduction of new interaction API ([#400](https://github.com/EOX-A/EOxElements/issues/400)) ([808539b](https://github.com/EOX-A/EOxElements/commit/808539b5846b6ac010e3bd7686c0aaf1c5c86cf9))

## [0.9.1](https://github.com/EOX-A/EOxElements/compare/map-v0.9.0...map-v0.9.1) (2023-11-21)


### Miscellaneous Chores

* Adaptations for layerConfig ([#430](https://github.com/EOX-A/EOxElements/issues/430)) ([75b29b3](https://github.com/EOX-A/EOxElements/commit/75b29b35e8f2e468a8c7c35f3c296549f367f28f))

## [0.9.0](https://github.com/EOX-A/EOxElements/compare/map-v0.8.3...map-v0.9.0) (2023-11-16)


### Features

* Add proj4  in order to support custom projections ([#388](https://github.com/EOX-A/EOxElements/issues/388)) ([4cc398c](https://github.com/EOX-A/EOxElements/commit/4cc398cdb913ba1a884952e6ae37f549863b546a))
* Display of drawn feature ([#371](https://github.com/EOX-A/EOxElements/issues/371)) ([43753b6](https://github.com/EOX-A/EOxElements/commit/43753b6e24fd799cc71fa1c41a71df37ca50608e))
* Remove tooltip overlay when pointer leaves ([#389](https://github.com/EOX-A/EOxElements/issues/389)) ([ece6bbd](https://github.com/EOX-A/EOxElements/commit/ece6bbdb2bf0ad7a792051bc01428bbc12811841))

## [0.8.3](https://github.com/EOX-A/EOxElements/compare/map-v0.8.3...map-v0.8.3) (2023-10-17)

### Bug Fixes

- Style selection and update ([#317](https://github.com/EOX-A/EOxElements/issues/317)) ([038502d](https://github.com/EOX-A/EOxElements/commit/038502d2022a7cd5bc9eaf40597b01c92671b3cd))

### Miscellaneous Chores

- Empty release ([b89ee96](https://github.com/EOX-A/EOxElements/commit/b89ee96d0bdc82396db2f66429f902598c6346cd))
- Update readme ([0ae05c8](https://github.com/EOX-A/EOxElements/commit/0ae05c84586f4deaf967f3396cc4ac4076675b74))

## [0.8.3](https://github.com/EOX-A/EOxElements/compare/map-v0.8.2...map-v0.8.3) (2023-10-17)

### Bug Fixes

- Style selection and update ([#317](https://github.com/EOX-A/EOxElements/issues/317)) ([038502d](https://github.com/EOX-A/EOxElements/commit/038502d2022a7cd5bc9eaf40597b01c92671b3cd))

### Miscellaneous Chores

- Empty release ([b89ee96](https://github.com/EOX-A/EOxElements/commit/b89ee96d0bdc82396db2f66429f902598c6346cd))
- Update readme ([0ae05c8](https://github.com/EOX-A/EOxElements/commit/0ae05c84586f4deaf967f3396cc4ac4076675b74))

## [0.8.2](https://github.com/EOX-A/EOxElements/compare/map-v0.8.1...map-v0.8.2) (2023-10-17)

### Bug Fixes

- Style selection and update ([#317](https://github.com/EOX-A/EOxElements/issues/317)) ([038502d](https://github.com/EOX-A/EOxElements/commit/038502d2022a7cd5bc9eaf40597b01c92671b3cd))

## 0.8.1 (2023-10-10)

### Miscellaneous Chores

- Update readme ([0ae05c8](https://github.com/EOX-A/EOxElements/commit/0ae05c84586f4deaf967f3396cc4ac4076675b74))
