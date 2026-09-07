import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { viteSingleFile } from 'vite-plugin-singlefile'

// 交付形态（指南 3.2）：最终打包为自包含单 HTML，断网双击即可演示
export default defineConfig({
  plugins: [react(), tailwindcss(), viteSingleFile()],
})
