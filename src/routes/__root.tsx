/// <reference types="vite/client" />
import type { ReactNode } from 'react'
import { HeadContent, Link, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import appCss from '@/styles/app.css?url'
import sansFont from '@fontsource/instrument-sans/files/instrument-sans-latin-400-normal.woff2?url'
import pixelFont from '@fontsource/departure-mono/files/departure-mono-latin-400-normal.woff2?url'
import { Header } from '@/components/site/header'
import { themeScript } from '@/components/site/theme-toggle'
import { Sprite } from '@/components/site/sprite'
import { cast } from '@/lib/cast'
import { colorByName } from '@/lib/tokens'
import { REPO_URL, searchEntries } from '@/lib/site'

const paper = colorByName['paper'].value

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Blade Instruments UI' },
      { name: 'description', content: 'The Blade Instruments design system. Small, sharp tools and notes from the workbench.' },
      { name: 'theme-color', content: paper.light, media: '(prefers-color-scheme: light)' },
      { name: 'theme-color', content: paper.dark, media: '(prefers-color-scheme: dark)' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/brand/bi-plate-ink.svg', type: 'image/svg+xml' },
      { rel: 'preload', href: sansFont, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
      { rel: 'preload', href: pixelFont, as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
    ],
    scripts: [{ children: themeScript }],
  }),
  shellComponent: RootDocument,
  component: () => (
    <>
      <Header label="UI" repoUrl={REPO_URL} search={searchEntries} searchPlaceholder="Color, notch, voice…" />
      <Outlet />
    </>
  ),
  notFoundComponent: NotFound,
})

function RootDocument({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  )
}

function NotFound() {
  return (
    <main className="mx-auto flex max-w-column flex-col items-start gap-4 px-4 py-24 md:px-6">
      <Sprite rows={cast[1].sprite} scale={6} label="Cat" />
      <span className="font-pixel text-pixel-label text-graphite">404</span>
      <h1 className="text-display">Nothing here</h1>
      <p className="text-graphite">The cat checked. This page doesn’t exist.</p>
      <Link to="/" className="text-indigo underline underline-offset-4">
        Back to the start
      </Link>
    </main>
  )
}
