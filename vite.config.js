import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

function detectCustomBgmPath() {
  const audioDir = path.resolve(__dirname, 'public/audio')
  if (!fs.existsSync(audioDir)) return ''
  const files = fs.readdirSync(audioDir)
  const audioFiles = files
    .filter((name) => /\.(mp3|m4a|aac|ogg|wav)$/i.test(name))
    .sort((a, b) => {
      if (a.toLowerCase() === 'gym-bgm.mp3') return -1
      if (b.toLowerCase() === 'gym-bgm.mp3') return 1
      return a.localeCompare(b)
    })
  return audioFiles.length > 0 ? `audio/${audioFiles[0]}` : ''
}

const customBgmPath = detectCustomBgmPath()

// https://vite.dev/config/
export default defineConfig({
  base: './',
  plugins: [vue()],
  define: {
    __CUSTOM_BGM_PATH__: JSON.stringify(customBgmPath),
  },
})
