---
url: https://zhensherlock.github.io/watermark-js-plus/zh/config/function.md
description: 查阅 Watermark 和 BlindWatermark 的实例方法，以及 ImageWatermark 支持的方法。
---

# Watermark 方法

以下方法和生命周期回调适用于 `Watermark` 和 `BlindWatermark`。为已有的 `<img>` 添加水印时，请参阅 [ImageWatermark 方法](#image-watermark-methods)。

**相关内容：** [Watermark 指南](/zh/guide/watermark) · [图片水印指南](/zh/guide/image) · [水印配置生成器](/zh/tools/watermark-configurator)

## create()

* **描述**: 在指定父元素上创建并渲染水印
* **行为**:
  * 如果父元素中已有重复水印，则直接返回且不创建
  * 根据contentType（文本/图片/多行文本/富文本）检查内容有效性
  * 使用配置的样式（旋转、透明度等）生成水印画布
  * 将画布转换为带有正确定位的背景图片
  * 应用防御性CSS（!important标记，pointer-events: none）
  * 处理固定（body/html）和自定义父元素
  * 如果mutationObserve=true，则设置MutationObserver
  * 首次创建成功时触发 `onSuccess`，普通重绘不会重复触发。显式调用 `destroy()` 后再次创建成功会重新触发
  * 如果水印图片或富文本生成的图片加载失败，返回的 Promise 会被拒绝
* **返回**: `Promise<void>`
* **示例**:

```javascript
  await watermark.create();
```

## destroy()

* **描述**: 完全移除水印并清理观察者
* **行为**:
  * 触发 `onBeforeDestroy()` 回调
  * 断开所有 MutationObservers
  * 移除水印DOM节点
  * 触发 `onDestroyed()` 回调
* **示例**:

```javascript
  watermark.destroy();
```

## check()

* **描述**: 验证水印在DOM中的存在性
* **返回**: `Promise<boolean>`
  * true: 水印存在于父元素中
  * false: 未找到水印
* **示例**:

```javascript
  const exists = await watermark.check();
```

## changeOptions()

* **描述**: 更新水印配置
* **参数**:
  * args: `Partial<WatermarkOptions>` - 新的配置选项（默认: `{}`）
  * mode: 'overwrite'|'append' - 如何合并新选项（默认: `'overwrite'`）
  * redraw: boolean - 是否立即重新创建 (默认: true)
* **行为**:
  * `overwrite` 会替换之前的显式配置，未传入的配置恢复默认值
  * `append` 会浅合并新旧配置，传入新的 `gridLayoutOptions` 会整体替换之前的对象。合并时不会修改调用方传入的配置对象
  * 如果 monitorProtection=true，则启用保护
  * 如果 redraw=true，则重新创建水印
  * 当 `redraw` 为 `true` 时，`create()` 中的图片加载错误会使返回的 Promise 被拒绝
* **返回**: `Promise<void>`
* **示例**:

```javascript
  await watermark.changeOptions({ content: 'New Text' }, 'append');
```

## 技术细节

* **DOM Structure**:

```html
<div style="/* 防御性CSS */">
  <div style="/* 背景图片样式 */"></div>
</div>
```

* **保护机制**:
  * MutationObserver用于检测DOM篡改
  * 修改时自动重新创建
  * CSS !important覆盖

* **生命周期回调**:
  * `onSuccess`: 首次创建成功时触发，调用 `destroy()` 后重新创建成功时也会触发
  * `onBeforeDestroy`: 移除前触发
  * `onDestroyed`: 移除后触发
  * `onObserveError`: MutationObserver 失败时触发

## ImageWatermark 方法 {#image-watermark-methods}

将已加载的 `HTMLImageElement` 传给 [`dom`](/zh/config/#image-watermark-options)。实例只提供两个方法。

* `await watermark.create()` 绘制水印，并将图片的 `src` 替换为 PNG Data URL。水印素材加载失败时，Promise 会被拒绝。绘制成功后再次调用不会重复绘制，直到调用 `destroy()`。
* `watermark.destroy()` 恢复构造实例时保存的 `src`。请等 `create()` 完成后再恢复原图。

`ImageWatermark` 不提供 `check()` 和 `changeOptions()`，也不会监听 DOM 变化或触发 `onSuccess`、`onBeforeDestroy`、`onDestroyed`、`onObserveError`。请使用 `await` 和 `try…catch` 处理绘制结果和错误。
