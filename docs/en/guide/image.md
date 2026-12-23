---
layout: doc
description: Render text or image watermarks directly into existing browser images with the ImageWatermark API.
---
# Image Watermark

<script setup lang="ts">
import { ElAffix, ElSpace } from 'element-plus';
import VPButton from 'vitepress/dist/client/theme-default/components/VPButton.vue';
import { onMounted, ref } from 'vue';
import { ImageWatermark } from '../../../src';
import imageSrc from '../../public/image.png';

let textWatermark = null;
let textWatermarkImgDom = null;
const textWatermarkIsFirst = ref(true);
let imageWatermark = null;
let imageWatermarkImgDom = null;
const imageWatermarkIsFirst = ref(true);

onMounted(() => {
  // text watermark
  textWatermarkImgDom = document.querySelector('.text-watermark-image');
  textWatermarkImgDom.addEventListener('load', () => {
    if (!textWatermarkIsFirst.value) {
      return
    }
    textWatermark = new ImageWatermark({
      content: 'my text watermark',
      width: textWatermarkImgDom.width,
      height: textWatermarkImgDom.height,
      dom: textWatermarkImgDom,
      rotate: 0,
      translatePlacement: 'bottom-end',
      fontColor: '#fff',
      globalAlpha: 0.5,
      fontSize: '30px',
      crossOrigin: true,
    });
    textWatermarkIsFirst.value = false
  })

  // image watermark
  imageWatermarkImgDom = document.querySelector('.image-watermark-image');
  imageWatermarkImgDom.addEventListener('load', () => {
    if (!imageWatermarkIsFirst.value) {
      return
    }
    imageWatermark = new ImageWatermark({
      contentType: 'image',
      image: 'https://cdn.jsdelivr.net/gh/zhensherlock/oss@main/uPic/github-mkWBiK.png',
      imageWidth: 200,
      width: imageWatermarkImgDom.width,
      height: imageWatermarkImgDom.height,
      dom: imageWatermarkImgDom,
      rotate: 0,
      translatePlacement: 'bottom-end'
    });
    imageWatermarkIsFirst.value = false
  });
});

const handleAddTextWatermark = () => {
  textWatermark.create();
};
const handleRemoveTextWatermark = () => {
  textWatermark.destroy();
};

const handleAddImageWatermark = () => {
  imageWatermark.create();
};
const handleRemoveImageWatermark = () => {
  imageWatermark.destroy();
};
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

<div>

  <img class="text-watermark-image" :src="imageSrc">

[//]: # (  <img class="text-watermark-image" src="https://cdn.jsdelivr.net/gh/zhensherlock/oss@main/uPic/402413381-a24bd4a5-c4e0-45d6-b8ce-94e99e29a111-dowV4C.png">)
</div>
<el-affix target=".text-card" position="bottom" :offset="0">
  <el-space class="block-operation">
    <VPButton text="Add Text Watermark" @click="handleAddTextWatermark"></VPButton>
    <VPButton text="Remove Text Watermark" @click="handleRemoveTextWatermark"></VPButton>
  </el-space>
</el-affix>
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

<div>
  <img class="image-watermark-image" :src="imageSrc">
</div>
<el-affix target=".image-card" position="bottom" :offset="0">
  <el-space class="block-operation">
    <VPButton text="Add Image Watermark" @click="handleAddImageWatermark"></VPButton>
    <VPButton text="Remove Image Watermark" @click="handleRemoveImageWatermark"></VPButton>
  </el-space>
</el-affix>
</div>
