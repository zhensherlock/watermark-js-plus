import { ElMessage } from 'element-plus'
import { useData } from 'vitepress'

export function useWatermarkActions() {
  const { lang } = useData()
  let pending = Promise.resolve()

  // Finish a pending draw before the next click updates or removes the watermark.
  return (action: () => void | Promise<void>) => {
    pending = pending.then(action).catch(() => {
      ElMessage.error(
        lang.value.startsWith('zh')
          ? '水印操作失败，请检查图片或水印内容后重试。'
          : 'Could not apply the watermark change. Check the image or content and try again.',
      )
    })
    return pending
  }
}
