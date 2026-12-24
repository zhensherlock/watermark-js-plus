import 'cross-fetch/polyfill'
import { WritableStream } from 'node:stream/web'

// Jimp loads sax 2, which extends WritableStream at import time.
if (typeof globalThis.WritableStream === 'undefined') {
  Object.assign(globalThis, { WritableStream })
}
