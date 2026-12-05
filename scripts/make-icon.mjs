// Draws the DevLaunch icon (a graduation cap on teal) as a 256x256 PNG packed
// into an .ico, so the Desktop shortcut has its own icon instead of a browser.
import { writeFileSync, mkdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { deflateSync } from 'node:zlib'

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const size = 256
const samples = 4

const teal = [3, 96, 92]
const white = [255, 255, 255]

function inRoundedRect(x, y, x0, y0, x1, y1, r) {
  if (x < x0 || x > x1 || y < y0 || y > y1) return false
  const nx = Math.min(Math.max(x, x0 + r), x1 - r)
  const ny = Math.min(Math.max(y, y0 + r), y1 - r)
  return (x - nx) ** 2 + (y - ny) ** 2 <= r * r
}

function onCap(x, y) {
  // Mortarboard: a wide diamond with the narrow band of the cap beneath it.
  const dx = Math.abs(x - 128) / 94
  const dy = Math.abs(y - 112) / 44
  if (dx + dy <= 1) return true
  return x >= 102 && x <= 154 && y >= 146 && y <= 184
}

const pixels = Buffer.alloc(size * size * 4)

for (let py = 0; py < size; py++) {
  for (let px = 0; px < size; px++) {
    let bgHits = 0
    let capHits = 0
    for (let sy = 0; sy < samples; sy++) {
      for (let sx = 0; sx < samples; sx++) {
        const x = px + (sx + 0.5) / samples
        const y = py + (sy + 0.5) / samples
        if (!inRoundedRect(x, y, 8, 8, 248, 248, 56)) continue
        bgHits++
        if (onCap(x, y)) capHits++
      }
    }
    const total = samples * samples
    const alpha = Math.round((bgHits / total) * 255)
    const mix = bgHits === 0 ? 0 : capHits / bgHits
    const i = (py * size + px) * 4
    pixels[i] = Math.round(teal[0] + (white[0] - teal[0]) * mix)
    pixels[i + 1] = Math.round(teal[1] + (white[1] - teal[1]) * mix)
    pixels[i + 2] = Math.round(teal[2] + (white[2] - teal[2]) * mix)
    pixels[i + 3] = alpha
  }
}

const crcTable = Array.from({ length: 256 }, (_, n) => {
  let c = n
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
  return c >>> 0
})

function crc32(buffer) {
  let c = 0xffffffff
  for (const byte of buffer) c = crcTable[(c ^ byte) & 0xff] ^ (c >>> 8)
  return (c ^ 0xffffffff) >>> 0
}

function chunk(type, data) {
  const length = Buffer.alloc(4)
  length.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([length, body, crc])
}

const header = Buffer.alloc(13)
header.writeUInt32BE(size, 0)
header.writeUInt32BE(size, 4)
header[8] = 8 // bit depth
header[9] = 6 // RGBA
const raw = Buffer.alloc(size * (size * 4 + 1))
for (let y = 0; y < size; y++) {
  raw[y * (size * 4 + 1)] = 0 // filter: none
  pixels.copy(raw, y * (size * 4 + 1) + 1, y * size * 4, (y + 1) * size * 4)
}
const png = Buffer.concat([
  Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
  chunk('IHDR', header),
  chunk('IDAT', deflateSync(raw, { level: 9 })),
  chunk('IEND', Buffer.alloc(0)),
])

const ico = Buffer.alloc(6 + 16)
ico.writeUInt16LE(0, 0) // reserved
ico.writeUInt16LE(1, 2) // type: icon
ico.writeUInt16LE(1, 4) // one image
ico[6] = 0 // width 256
ico[7] = 0 // height 256
ico[8] = 0 // palette
ico[9] = 0 // reserved
ico.writeUInt16LE(1, 10) // colour planes
ico.writeUInt16LE(32, 12) // bits per pixel
ico.writeUInt32LE(png.length, 14)
ico.writeUInt32LE(22, 18) // image offset

mkdirSync(join(root, 'public'), { recursive: true })
const out = join(root, 'public', 'devlaunch.ico')
writeFileSync(out, Buffer.concat([ico, png]))
console.log(`Wrote ${out} (${png.length} bytes of PNG)`)
