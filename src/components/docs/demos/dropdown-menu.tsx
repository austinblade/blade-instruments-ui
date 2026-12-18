import * as React from 'react'
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'

// Used by the examples on content/components/dropdown-menu.mdx.
export { CreditCardIcon, LogOutIcon, SettingsIcon, UserIcon, UserPlusIcon, UsersIcon } from 'lucide-react'

const columns = ['Status', 'Owner', 'Updated']

/** Checkbox and radio items hold state, so this one lives here rather than in a fence. */
export function DropdownMenuViewOptions() {
  const [density, setDensity] = React.useState('comfortable')
  const [shown, setShown] = React.useState(['Status', 'Owner'])
  const toggle = (name: string) =>
    setShown((current) => (current.includes(name) ? current.filter((c) => c !== name) : [...current, name]))

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">View options</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-52">
        <DropdownMenuLabel>Density</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={density} onValueChange={setDensity}>
          <DropdownMenuRadioItem value="compact">Compact</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="comfortable">Comfortable</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Columns</DropdownMenuLabel>
        {columns.map((column) => (
          <DropdownMenuCheckboxItem
            key={column}
            checked={shown.includes(column)}
            onCheckedChange={() => toggle(column)}
          >
            {column}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
