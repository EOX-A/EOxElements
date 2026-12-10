[**@eox/elements**](../../../README.md)

***

[@eox/elements](../../../modules.md) / [elements/map](../README.md) / GlobeConfig

# Type Alias: GlobeConfig

> **GlobeConfig** = `object`

Defined in: [elements/map/src/types.ts:273](https://github.com/EOX-A/EOxElements/blob/6ff3e34dccbae268e2cec6b11184c0dc176ff922/elements/map/src/types.ts#L273)

Configuration for the globe projection.

## Properties

### atmosphere?

> `optional` **atmosphere?**: `boolean`

Defined in: [elements/map/src/types.ts:288](https://github.com/EOX-A/EOxElements/blob/6ff3e34dccbae268e2cec6b11184c0dc176ff922/elements/map/src/types.ts#L288)

Whether to draw an atmosphere around the globe.
Defaults to false.

***

### stars?

> `optional` **stars?**: `boolean` \| [`GlobeStarFaces`](GlobeStarFaces.md)

Defined in: [elements/map/src/types.ts:296](https://github.com/EOX-A/EOxElements/blob/6ff3e34dccbae268e2cec6b11184c0dc176ff922/elements/map/src/types.ts#L296)

Stars around the globe: `true` for the default star map, or the image
URLs of six cube faces. Applies when the globe is created.
Default star map: Solar System Scope, CC BY 4.0.
Defaults to false.

#### See

https://www.solarsystemscope.com/textures/

***

### terrain?

> `optional` **terrain?**: `boolean`

Defined in: [elements/map/src/types.ts:278](https://github.com/EOX-A/EOxElements/blob/6ff3e34dccbae268e2cec6b11184c0dc176ff922/elements/map/src/types.ts#L278)

Option for whether or not there will be terrain on the globe projection.
Defaults to false.

***

### useHighLOD?

> `optional` **useHighLOD?**: `boolean`

Defined in: [elements/map/src/types.ts:283](https://github.com/EOX-A/EOxElements/blob/6ff3e34dccbae268e2cec6b11184c0dc176ff922/elements/map/src/types.ts#L283)

Whether use high level of details or not.
Defaults to false.
