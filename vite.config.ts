import { defineConfig } from 'vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import { cloudflare } from '@cloudflare/vite-plugin'
import viteReact from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { fileURLToPath } from 'node:url'
import mdx from '@mdx-js/rollup'
import remarkGfm from 'remark-gfm'
import remarkFrontmatter from 'remark-frontmatter'
import remarkMdxFrontmatter from 'remark-mdx-frontmatter'
import rehypeSlug from 'rehype-slug'
import rehypeShiki from '@shikijs/rehype'
import remarkExample from './scripts/remark-example'
import { createCssVariablesTheme } from 'shiki'

// Code colors come from the brand tokens (see src/styles/app.css).
const bladeTheme = createCssVariablesTheme({
  name: 'blade',
  variablePrefix: '--code-',
  variableDefaults: {},
  fontStyle: true,
})

export default defineConfig({
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
      '~': fileURLToPath(new URL('.', import.meta.url)),
    },
  },
  plugins: [
    {
      enforce: 'pre',
      ...mdx({
        providerImportSource: '@/components/docs/mdx-provider',
        remarkPlugins: [remarkGfm, remarkFrontmatter, remarkMdxFrontmatter, remarkExample],
        rehypePlugins: [rehypeSlug, [rehypeShiki, { theme: bladeTheme }]],
      }),
    },
    cloudflare({ viteEnvironment: { name: 'ssr' } }),
    tanstackStart(),
    viteReact({ include: /\.(mdx|js|jsx|ts|tsx)$/ }),
    tailwindcss(),
  ],
})
