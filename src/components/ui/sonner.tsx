'use client'

import * as React from 'react'
import { Toaster as Sonner, type ToasterProps } from 'sonner'
import { CircleCheckIcon, InfoIcon, TriangleAlertIcon, OctagonXIcon, Loader2Icon } from 'lucide-react'

// The Blade Instruments toaster: Sonner, unstyled and dressed in the tokens.
// Paper, a 1px rule, square, no shadow; the type shows as a filled square
// behind its icon. Docs: ui.bladeinstruments.com/components/sonner

// The theme is the `dark` class on <html>, the same switch the tokens follow,
// so no theme provider is needed. Sonner reads it for its own few defaults.
function useDocumentTheme(): ToasterProps['theme'] {
  const [theme, setTheme] = React.useState<ToasterProps['theme']>('light')
  React.useEffect(() => {
    const root = document.documentElement
    const read = () => setTheme(root.classList.contains('dark') ? 'dark' : 'light')
    read()
    const observer = new MutationObserver(read)
    observer.observe(root, { attributes: true, attributeFilter: ['class'] })
    return () => observer.disconnect()
  }, [])
  return theme
}

const Toaster = ({ theme, toastOptions, ...props }: ToasterProps) => {
  const documentTheme = useDocumentTheme()

  return (
    <Sonner
      theme={theme ?? documentTheme}
      className="group"
      icons={{
        success: <CircleCheckIcon className="size-4" />,
        info: <InfoIcon className="size-4" />,
        warning: <TriangleAlertIcon className="size-4" />,
        error: <OctagonXIcon className="size-4" />,
        loading: <Loader2Icon className="size-4 animate-spin" />,
      }}
      toastOptions={{
        ...toastOptions,
        unstyled: true,
        classNames: {
          toast:
            'flex w-full items-start gap-3 border border-rule bg-popover p-4 text-small text-popover-foreground',
          content: 'flex min-w-0 flex-1 flex-col gap-1',
          title: 'font-medium text-foreground',
          description: 'text-muted-foreground',
          icon: 'flex size-6 shrink-0 items-center justify-center',
          success: '[&_[data-icon]]:bg-celadon [&_[data-icon]]:text-paper',
          error: '[&_[data-icon]]:bg-vermilion [&_[data-icon]]:text-paper',
          info: '[&_[data-icon]]:bg-indigo [&_[data-icon]]:text-paper',
          warning: '[&_[data-icon]]:bg-straw [&_[data-icon]]:text-paper',
          actionButton:
            'notch ml-auto inline-flex h-8 shrink-0 items-center bg-primary px-3 text-small font-medium text-primary-foreground hover:bg-graphite',
          cancelButton:
            'ml-auto inline-flex h-8 shrink-0 items-center border border-graphite px-3 text-small font-medium text-ink hover:border-ink hover:bg-paper-well',
          closeButton: 'border border-rule bg-popover text-graphite hover:text-ink',
          ...toastOptions?.classNames,
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
