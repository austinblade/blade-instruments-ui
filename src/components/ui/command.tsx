'use client'

import * as React from 'react'
import { Command as CommandPrimitive } from 'cmdk'
import { cva, type VariantProps } from 'class-variance-authority'
import { cn } from '@/lib/utils'

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { SearchIcon, CheckIcon } from 'lucide-react'

// The Blade Instruments command list: cmdk, held to the standards. The same
// paper and rule as the site's own ⌘K search. Docs: ui.bladeinstruments.com/components/command

// Inside a CommandDialog the dialog supplies the edge; standing alone on a
// page the list needs its own.
const commandVariants = cva('flex size-full flex-col overflow-hidden bg-popover text-popover-foreground', {
  variants: {
    variant: {
      default: '',
      outline: 'border border-rule',
    },
  },
  defaultVariants: {
    variant: 'default',
  },
})

function Command({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<typeof CommandPrimitive> & VariantProps<typeof commandVariants>) {
  return (
    <CommandPrimitive
      data-slot="command"
      data-variant={variant}
      className={cn(commandVariants({ variant, className }))}
      {...props}
    />
  )
}

function CommandDialog({
  title = 'Command palette',
  description = 'Search for a command to run.',
  children,
  className,
  showCloseButton = false,
  ...props
}: React.ComponentProps<typeof Dialog> & {
  title?: string
  description?: string
  className?: string
  showCloseButton?: boolean
}) {
  return (
    <Dialog {...props}>
      <DialogContent
        className={cn('top-1/5 translate-y-0 gap-0 overflow-hidden p-0', className)}
        showCloseButton={showCloseButton}
      >
        {/* Inside the content, so the dialog is named by it. The children are
            the parts of a Command, which wraps them here. */}
        <DialogHeader className="sr-only">
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>
        <Command>{children}</Command>
      </DialogContent>
    </Dialog>
  )
}

function CommandInput({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Input>) {
  return (
    <div data-slot="command-input-wrapper" className="flex h-12 items-center gap-2 border-b border-rule px-3">
      <SearchIcon className="size-4 shrink-0 text-graphite" aria-hidden="true" />
      <CommandPrimitive.Input
        data-slot="command-input"
        className={cn(
          'h-full w-full min-w-0 bg-transparent text-body outline-none placeholder:text-graphite disabled:cursor-not-allowed disabled:text-graphite',
          className,
        )}
        {...props}
      />
    </div>
  )
}

function CommandList({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.List>) {
  return (
    <CommandPrimitive.List
      data-slot="command-list"
      className={cn('max-h-72 scroll-py-1 overflow-x-hidden overflow-y-auto p-1 outline-none', className)}
      {...props}
    />
  )
}

function CommandEmpty({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Empty>) {
  return (
    <CommandPrimitive.Empty
      data-slot="command-empty"
      className={cn('py-6 text-center text-small text-graphite', className)}
      {...props}
    />
  )
}

function CommandGroup({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Group>) {
  return (
    <CommandPrimitive.Group
      data-slot="command-group"
      className={cn(
        'overflow-hidden text-foreground **:[[cmdk-group-heading]]:px-2 **:[[cmdk-group-heading]]:pt-2 **:[[cmdk-group-heading]]:pb-1 **:[[cmdk-group-heading]]:font-pixel **:[[cmdk-group-heading]]:text-pixel-label **:[[cmdk-group-heading]]:text-graphite',
        className,
      )}
      {...props}
    />
  )
}

function CommandSeparator({ className, ...props }: React.ComponentProps<typeof CommandPrimitive.Separator>) {
  return (
    <CommandPrimitive.Separator
      data-slot="command-separator"
      className={cn('-mx-1 my-1 h-px bg-rule', className)}
      {...props}
    />
  )
}

function CommandItem({ className, children, ...props }: React.ComponentProps<typeof CommandPrimitive.Item>) {
  return (
    <CommandPrimitive.Item
      data-slot="command-item"
      className={cn(
        'group/command-item relative flex cursor-default items-center gap-2 px-2 py-2 text-small outline-none select-none',
        'data-[selected=true]:bg-paper-well data-[disabled=true]:pointer-events-none data-[disabled=true]:text-graphite',
        "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
        className,
      )}
      {...props}
    >
      {children}
      <CheckIcon className="invisible ml-auto group-has-data-[slot=command-shortcut]/command-item:hidden group-data-[checked=true]/command-item:visible" />
    </CommandPrimitive.Item>
  )
}

function CommandShortcut({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span
      data-slot="command-shortcut"
      className={cn('ml-auto pl-4 text-small text-graphite', className)}
      {...props}
    />
  )
}

export {
  Command,
  CommandDialog,
  CommandInput,
  CommandList,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandShortcut,
  CommandSeparator,
}
