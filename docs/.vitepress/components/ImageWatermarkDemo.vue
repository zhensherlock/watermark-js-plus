<script setup lang="ts">
import { ElAffix, ElSpace } from 'element-plus'
import { useData } from 'vitepress'
import VPButton from 'vitepress/dist/client/theme-default/components/VPButton.vue'
import { ref } from 'vue'
import { ImageWatermark } from '../../../src'
import imageSrc from '../../public/image.png'
import { useWatermarkActions } from '../composables/useWatermarkActions'

const props = defineProps<{ type: 'text' | 'image' }>()
const { lang } = useData()
const labels = lang.value.startsWith('zh')
  ? {
      alt: '水印示例图片',
      text: ['添加文本水印', '移除文本水印'],
      image: ['添加图片水印', '移除图片水印'],
    }
  : {
      alt: 'Watermark example',
      text: ['Add Text Watermark', 'Remove Text Watermark'],
      image: ['Add Image Watermark', 'Remove Image Watermark'],
    }
const [addLabel, removeLabel] = labels[props.type]
const image = ref<HTMLImageElement>()
const run = useWatermarkActions()
let watermark: ImageWatermark | undefined

function add() {
  return run(async () => {
    const dom = image.value
    if (!dom || watermark) return
    await dom.decode()
    const instance = new ImageWatermark({
      dom,
      width: dom.width,
      height: dom.height,
      rotate: 0,
      translatePlacement: 'bottom-end',
      contentType: props.type,
      ...(props.type === 'text'
        ? { content: 'my text watermark', fontColor: '#fff', globalAlpha: 0.5, fontSize: '30px' }
        : { image: 'https://cdn.jsdelivr.net/gh/zhensherlock/oss@main/uPic/github-mkWBiK.png', imageWidth: 200 }),
    })
    await instance.create()
    watermark = instance
  })
}

function remove() {
  return run(() => {
    watermark?.destroy()
    watermark = undefined
  })
}
</script>

<template>
  <img ref="image" :class="`${type}-watermark-image`" :src="imageSrc" :alt="labels.alt" />
  <ElAffix :target="`.${type}-card`" position="bottom" :offset="0">
    <ElSpace class="block-operation">
      <VPButton :text="addLabel" @click="add" />
      <VPButton :text="removeLabel" @click="remove" />
    </ElSpace>
  </ElAffix>
</template>
