---
layout: doc
description: Render text or image watermarks directly into existing browser images with the ImageWatermark API.
---
# Image Watermark

<script setup lang="ts">
import ImageWatermarkDemo from '../../.vitepress/components/ImageWatermarkDemo.vue'
</script>

<el-backtop></el-backtop>

See [ImageWatermark options](/config/#image-watermark-options) and [ImageWatermark methods](/config/function#image-watermark-methods).

If the watermark image fails to load, `create()` rejects and leaves the target image unchanged. Catch the error before retrying or choosing a different watermark image.

Use these examples in an ES module or an async function. To restore the original image, call `watermark.destroy()` later, for example in a button click handler.

## Text Watermark

<div class="text-card">

```html
<img class="text-watermark-image" src="https://cdn.jsdelivr.net/gh/zhensherlock/oss@main/uPic/402413381-a24bd4a5-c4e0-45d6-b8ce-94e99e29a111-dowV4C.png" crossorigin="anonymous">
```

```js
import { ImageWatermark } from 'watermark-js-plus'

const imgDom = document.querySelector('.text-watermark-image')
if (!(imgDom instanceof HTMLImageElement)) {
  throw new Error('Target image not found.')
}

try {
  await imgDom.decode()
  const watermark = new ImageWatermark({
    content: 'my text watermark',
    width: imgDom.width,
    height: imgDom.height,
    dom: imgDom,
    rotate: 0,
    translatePlacement: 'bottom-end',
    fontColor: '#fff',
    globalAlpha: 0.5,
    fontSize: '30px',
    crossOrigin: true
  })
  await watermark.create()

  // watermark.destroy()
} catch (error) {
  console.error('Check the target image and watermark source.', error)
}
```

<ImageWatermarkDemo type="text" />
</div>

## Image Watermark

<div class="image-card">

```html
<img class="image-watermark-image" src="https://cdn.jsdelivr.net/gh/zhensherlock/oss@main/uPic/402413381-a24bd4a5-c4e0-45d6-b8ce-94e99e29a111-dowV4C.png" crossorigin="anonymous">
```

```js
import { ImageWatermark } from 'watermark-js-plus'

const imgDom = document.querySelector('.image-watermark-image')
if (!(imgDom instanceof HTMLImageElement)) {
  throw new Error('Target image not found.')
}

try {
  await imgDom.decode()
  const watermark = new ImageWatermark({
    contentType: 'image',
    image: 'https://cdn.jsdelivr.net/gh/zhensherlock/oss@main/uPic/github-mkWBiK.png',
    imageWidth: 200,
    width: imgDom.width,
    height: imgDom.height,
    dom: imgDom,
    rotate: 0,
    translatePlacement: 'bottom-end',
    crossOrigin: true
  })
  await watermark.create()

  // watermark.destroy()
} catch (error) {
  console.error('Check the target image and watermark source.', error)
}
```

<ImageWatermarkDemo type="image" />
</div>
