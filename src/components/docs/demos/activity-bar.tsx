import { useState, type ReactNode } from 'react'

// The examples on content/components/activity-bar.mdx.

export { FilesIcon, GitBranchIcon, SearchIcon, SettingsIcon } from 'lucide-react'

/**
 * Holds the selected view for an example, since a fence can't call hooks.
 * Your page keeps it in its own state.
 */
export function ActivityBarState({
  initial,
  children,
}: {
  initial: string
  children: (state: [string, (value: string) => void]) => ReactNode
}) {
  return children(useState(initial))
}
