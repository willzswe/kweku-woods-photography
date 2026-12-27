import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { writeFile, readFile, mkdir } from 'node:fs/promises'
import { pages, render } from './src/pages.js'

// Pre-render the same pages served by Vite so direct links work on static hosts.
export default defineConfig(({ command }) => ({
  plugins: [tailwindcss(), {
    name: 'photography-pages',
    transformIndexHtml(html, ctx) {
      if (command === 'build') return html
      const path = new URL(ctx.originalUrl || ctx.path, 'http://localhost').pathname
      return render(html, path)
    },
    async closeBundle() {
      if (command !== 'build') return
      const template = await readFile('dist/index.html', 'utf8')
      for (const path of Object.keys(pages)) {
        await mkdir('dist' + path, { recursive: true })
        await writeFile('dist' + path + 'index.html', render(template, path))
      }
      await writeFile('dist/404.html', render(template, '/404/'))
    }
  }]
}))
