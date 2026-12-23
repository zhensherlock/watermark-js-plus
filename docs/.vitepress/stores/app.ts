import { defineStore } from 'pinia'
import { shallowRef } from 'vue'
import { BlindWatermark, Watermark } from '../../../src'
import type { ChangeOptionsMode, CreateWatermarkModeType, WatermarkOptions } from '../../../src'
import { useWatermarkActions } from '../composables/useWatermarkActions'

export const useAppStore = defineStore('app', () => {
  const watermark = shallowRef<Watermark>()
  const run = useWatermarkActions()

  function createWatermark(args: Partial<WatermarkOptions>, mode: CreateWatermarkModeType = 'default') {
    return run(() => {
      watermark.value?.destroy()
      const WatermarkClass = mode === 'blind' ? BlindWatermark : Watermark
      watermark.value = new WatermarkClass({ monitorProtection: true, ...args })
      return watermark.value.create()
    })
  }

  function changeWatermark(args: Partial<WatermarkOptions> = {}, mode: ChangeOptionsMode = 'overwrite', redraw = true) {
    return run(() => watermark.value?.changeOptions({ monitorProtection: true, ...args }, mode, redraw))
  }

  function removeWatermark() {
    return run(() => {
      watermark.value?.destroy()
      watermark.value = undefined
    })
  }

  return { watermark, createWatermark, changeWatermark, removeWatermark }
})
