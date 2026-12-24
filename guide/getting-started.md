---
url: https://zhensherlock.github.io/watermark-js-plus/guide/getting-started.md
description: >-
  Install watermark-js-plus and add your first browser watermark with npm, yarn,
  or a version-pinned CDN script.
---

# Getting Started

## Installation

Using npm:

```bash
$ npm install watermark-js-plus
```

Using yarn:

```bash
$ yarn add watermark-js-plus
```

## Basic Usage

1. Import watermark plugin

```ts
import { Watermark } from 'watermark-js-plus'
```

2. Create instance

```ts
const watermark = new Watermark({
  content: 'hello my watermark',
  width: 200,
  height: 200,
  onSuccess: () => {
    // success callback
  }
})
```

3. Create the watermark in an ES module or an async function. Wait for it to finish before updating or removing it.

```ts
await watermark.create()
```

## CDN Usage

Using jsDelivr CDN

```html
<script src="https://cdn.jsdelivr.net/npm/watermark-js-plus@1.6.9/dist/index.iife.min.js"></script>
```

Using unpkg CDN

```html
<script src="https://unpkg.com/watermark-js-plus@1.6.9/dist/index.iife.min.js"></script>
```

Using cdnjs CDN

```html
<script src="https://cdnjs.cloudflare.com/ajax/libs/watermark-js-plus/1.6.9/index.iife.min.js"></script>
```

Usage example:

```js
const watermark = new WatermarkPlus.Watermark({
  content: 'hello my watermark',
  width: 200,
  height: 200
})
watermark.create().catch(console.error)
```
