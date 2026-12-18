/// <reference types="vite/client" />
import type { ReactNode } from 'react'
import { HeadContent, Link, Outlet, Scripts, createRootRoute } from '@tanstack/react-router'
import appCss from '@/styles/app.css?url'
import { Header } from '@/components/site/header'
import { themeScript } from '@/components/site/theme-toggle'
import { Sprite } from '@/components/site/sprite'
import { cast } from '@/lib/cast'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'Blade Instruments UI' },
      { name: 'description', content: 'The Blade Instruments design system. Small, sharp tools and notes from the workbench.' },
      { name: 'theme-color', content: '#F3EEE2', media: '(prefers-color-scheme: light)' },
      { name: 'theme-color', content: '#1B1C19', media: '(prefers-color-scheme: dark)' },
    ],
    links: [
      { rel: 'stylesheet', href: appCss },
      { rel: 'icon', href: '/brand/bi-plate-ink.svg', type: 'image/svg+xml' },
      { rel: 'preload', href: '/fonts/instrument-sans-latin-400-normal.woff2', as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
      { rel: 'preload', href: '/fonts/departure-mono-latin-400-normal.woff2', as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
    ],
    scripts: [{ children: themeScript }],
  }),
  shellComponent: RootDocument,
  component: () => (
    <>
      <Header />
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
    <main className="mx-auto flex max-w-[640px] flex-col items-start gap-4 px-6 py-24">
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
