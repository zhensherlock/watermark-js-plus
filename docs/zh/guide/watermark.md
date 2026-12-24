---
layout: doc
description: 使用 Watermark API 为浏览器页面添加可配置的文本、图片、富文本、动态和容器水印。
---
# Watermark

<script setup lang="ts">
import { ElAffix, ElMessage, ElSpace } from 'element-plus';
import VPButton from 'vitepress/dist/client/theme-default/components/VPButton.vue';
import { getCurrentInstance, onMounted, onBeforeUnmount } from 'vue';
import { Watermark } from '../../../src';
import { useData } from 'vitepress';
import dayjs from 'dayjs';
import { useWatermarkActions } from '../../.vitepress/composables/useWatermarkActions'
import { useAppStore } from '../../.vitepress/stores/app';

const appStore = useAppStore();
const { isDark } = useData();
const app = getCurrentInstance();

// 子元素水印
const runChildAction = useWatermarkActions()
let childElementWatermark: Watermark

onMounted(() => {
  // 子元素水印
  childElementWatermark = new Watermark({
    parent: '.parent-element',
    width: 180,
    height: 180,
    textRowMaxWidth: 254,
    backgroundRepeat: 'no-repeat',
    zIndex: 900,
    movable: true
  });
});

const handleAddTextWatermark = () => {
  appStore.createWatermark({
    content: 'hello my watermark',
    fontColor: isDark.value ? '#fff' : '#000',
    width: 200,
    height: 200,
    rotate: 22,
    layout: 'grid',
    // mutationObserve: false,
    // auxiliaryLine: true,
    gridLayoutOptions: {
      rows: 2,
      cols: 2,
      gap: [20, 20],
      matrix: [[1, 0], [0, 1]]
    },
    advancedStyle: {
      type: 'linear',
      colorStops: [
        {
          offset: 0,
          color: 'red'
        },
        {
          offset: 1,
          color: 'blue'
        }
      ]
    },
    onSuccess: () => {
      ElMessage({
        appendTo: '#app',
        message: '文本水印添加成功！',
        type: 'success'
      }, app?.appContext);
    }
  })
};
const handleUpdateTextWatermark = () => {
  appStore.changeWatermark({
    content: 'update my text watermark at ' + dayjs().format('HH:mm:ss'),
    fontColor: isDark.value ? '#fff' : '#000'
  }, 'append')
};
const handleRemoveTextWatermark = () => {
  appStore.removeWatermark()
};

const handleAddMultiLineTextWatermark = () => {
  appStore.createWatermark({
    contentType: 'multi-line-text',
    content: 'multi text watermark',
    fontColor: isDark.value ? '#fff' : '#000',
    fontSize: '30px',
    width: 200,
    height: 200,
    shadowStyle: {
      shadowBlur: 10,
      shadowColor: '#000000FF',
      shadowOffsetX: 0,
      shadowOffsetY: 0
    },
    onSuccess: () => {
      ElMessage({
        appendTo: '#app',
        message: '多行文本水印添加成功！',
        type: 'success'
      }, app?.appContext);
    }
  });
};
const handleRemoveMultiLineTextWatermark = () => {
  appStore.removeWatermark()
};

const handleAddImageWatermark = () => {
  appStore.createWatermark({
    contentType: 'image',
    image: 'https://cdn.jsdelivr.net/gh/zhensherlock/oss@main/uPic/github-mkWBiK.png',
    imageWidth: 200,
    // imageHeight: 20,
    width: 300,
    height: 300,
    filter: 'grayscale(100%)',
    onSuccess: () => {
      ElMessage({
        appendTo: '#app',
        message: '图片水印添加成功！',
        type: 'success'
      }, app?.appContext);
    }
  })
};
const handleRemoveImageWatermark = () => {
  appStore.removeWatermark()
};

const handleAddRichTextWatermark = () => {
  appStore.createWatermark({
    contentType: 'rich-text',
    content: '<div style="background: #ccc;display: flex;flex-direction: column;"><div>太<span style="color: #f00">棒</span>了</div><img src="https://cdn.jsdelivr.net/gh/zhensherlock/oss@main/uPic/github-mkWBiK.png" width="100px"></div>',
    width: 300,
    height: 300,
    filter: 'blur(2px)',
    movable: true,
    onSuccess: () => {
      ElMessage({
        appendTo: '#app',
        message: '富文本水印添加成功！',
        type: 'success'
      }, app?.appContext);
    }
  });
};
const handleRemoveRichTextWatermark = () => {
  appStore.removeWatermark()
};

const handleAddChildElementWatermark = () => runChildAction(() => childElementWatermark.create())
const handleRemoveChildElementWatermark = () => runChildAction(() => childElementWatermark.destroy())

onBeforeUnmount(() => {
  appStore.removeWatermark()
  handleRemoveChildElementWatermark()
})
</script>

<el-backtop></el-backtop>

使用[水印配置生成器](/zh/tools/watermark-configurator)可以交互式调整参数并生成初始化代码。精确的 API 说明参见 [Watermark 配置项](/zh/config/)和 [Watermark 方法](/zh/config/function)。

请在 ES 模块或异步函数中运行以下示例。等 `create()` 完成后再更新或移除水印。需要移除时（例如组件卸载时）再调用 `destroy()`。

## 文本水印

<div class="text-watermark">

```js
import { Watermark } from 'watermark-js-plus' // 引入水印插件

const watermark = new Watermark({
  content: 'hello my watermark',
  width: 200,
  height: 200,
  rotate: 22,
  layout: 'grid',
  gridLayoutOptions: {
    rows: 2,
    cols: 2,
    gap: [20, 20],
    matrix: [[1, 0], [0, 1]]
  },
  advancedStyle: {
    type: 'linear',
    colorStops: [
      {
        offset: 0,
        color: 'red'
      },
      {
        offset: 1,
        color: 'blue'
      }
    ]
  },
  onSuccess: () => {
    // success callback
  }
})

await watermark.create()

// watermark.destroy()
```
<el-affix target=".text-watermark" position="bottom" :offset="0">
  <el-space class="block-operation">
    <VPButton text="添加文本水印" @click="handleAddTextWatermark"></VPButton>
    <VPButton text="修改文本水印" @click="handleUpdateTextWatermark"></VPButton>
    <VPButton text="删除文本水印" @click="handleRemoveTextWatermark"></VPButton>
  </el-space>
</el-affix>
</div>

## 多行文本水印

<div class="multiline-text-watermark">

```js
import { Watermark } from 'watermark-js-plus' // 引入水印插件

const watermark = new Watermark({
  contentType: 'multi-line-text',
  content: 'multi text watermark',
  fontSize: '30px',
  width: 200,
  height: 200,
  shadowStyle: {
    shadowBlur: 10,
    shadowColor: '#000000FF',
    shadowOffsetX: 0,
    shadowOffsetY: 0
  },
  onSuccess: () => {
    // success callback
  }
})

await watermark.create()

// watermark.destroy()
```
<el-affix target=".multiline-text-watermark" position="bottom" :offset="0">
  <el-space class="block-operation">
    <VPButton text="添加多行文本水印" @click="handleAddMultiLineTextWatermark"></VPButton>
    <VPButton text="删除多行文本水印" @click="handleRemoveMultiLineTextWatermark"></VPButton>
  </el-space>
</el-affix>
</div>

## 图片水印

<div class="image-watermark">

```js
import { Watermark } from 'watermark-js-plus' // 引入水印插件

const watermark = new Watermark({
  contentType: 'image',
  image: 'https://cdn.jsdelivr.net/gh/zhensherlock/oss@main/uPic/github-mkWBiK.png',
  width: 300,
  height: 300,
  imageWidth: 100, // 图片宽度
  // imageHeight: 20, // 图片高度
  filter: 'grayscale(100%)', // 灰阶
  onSuccess: () => {
    // success callback
  }
})

try {
  await watermark.create()
} catch (error) {
  console.error('水印绘制失败，请检查图片或水印内容。', error)
}

// watermark.destroy()
```
<el-affix target=".image-watermark" position="bottom" :offset="0">
  <el-space class="block-operation">
    <VPButton text="添加图片水印" @click="handleAddImageWatermark"></VPButton>
    <VPButton text="删除图片水印" @click="handleRemoveImageWatermark"></VPButton>
  </el-space>
</el-affix>
</div>

## 富文本水印

<div class="rich-text-watermark">

```js
import { Watermark } from 'watermark-js-plus' // 引入水印插件

const watermark = new Watermark({
  contentType: 'rich-text',
  content: '<div style="background: #ccc;display: flex;flex-direction: column;"><div>太<span style="color: #f00">棒</span>了</div><img src="https://cdn.jsdelivr.net/gh/zhensherlock/oss@main/uPic/github-mkWBiK.png" width="100px"></div>',
  width: 300,
  height: 300,
  filter: 'blur(2px)',
  movable: true,
  onSuccess: () => {
    // success callback
  }
})

try {
  await watermark.create()
} catch (error) {
  console.error('水印绘制失败，请检查图片或水印内容。', error)
}

// watermark.destroy()
```
<el-affix target=".rich-text-watermark" position="bottom" :offset="0">
  <el-space class="block-operation">
    <VPButton text="添加富文本水印" @click="handleAddRichTextWatermark"></VPButton>
    <VPButton text="删除富文本水印" @click="handleRemoveRichTextWatermark"></VPButton>
  </el-space>
</el-affix>
</div>

## 子元素水印

> 你需要**手动设置父级DOM元素的 `position` 样式**，例如：`position: relative`。

<div class="child-element-watermark">

```js
import { Watermark } from 'watermark-js-plus' // 引入水印插件

const watermark = new Watermark({
  parent: '.parent-element',
  width: 180,
  height: 180,
  textRowMaxWidth: 254,
  backgroundRepeat: 'no-repeat',
  zIndex: 900,
  movable: true
})

await watermark.create()

// watermark.destroy()
```
<div class="parent-element" style="border: 1px solid #333;width: 400px;height: 400px;margin-top: 10px;position: relative;overflow: hidden;">
  <div class="scroll-list" style="overflow: auto;width: 400px;height: 400px;">
    <div v-for="(item, index) in Array.from({length: 100})">{{index + 1}}</div>
  </div>
</div>
<el-affix target=".child-element-watermark" position="bottom" :offset="0" z-index="1000">
  <el-space class="block-operation">
    <VPButton text="添加子元素水印" @click="handleAddChildElementWatermark"></VPButton>
    <VPButton text="删除子元素水印" @click="handleRemoveChildElementWatermark"></VPButton>
  </el-space>
</el-affix>
</div>
