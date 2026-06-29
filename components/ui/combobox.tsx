"use client"

import * as React from "react"
import { Check, ChevronsUpDown } from "lucide-react"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface ComboboxProps {
  value: string
  onValueChange: (value: string) => void
  options: { value: string; label: string; group?: string; icon?: React.ReactNode }[]
  placeholder?: string
  searchPlaceholder?: string
  emptyText?: string
  className?: string
  widthClassName?: string
}

export function Combobox({
  value,
  onValueChange,
  options,
  placeholder = "Select option...",
  searchPlaceholder = "Search option...",
  emptyText = "No option found.",
  className,
  widthClassName = "w-full",
}: ComboboxProps) {
  const [open, setOpen] = React.useState(false)

  // Group options by their 'group' property
  const groupedOptions = React.useMemo(() => {
    const groups: Record<string, typeof options> = {}
    options.forEach((opt) => {
      const gName = opt.group || ""
      if (!groups[gName]) {
        groups[gName] = []
      }
      groups[gName].push(opt)
    })
    return groups
  }, [options])

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn(
            "justify-between text-xs border-border/80 bg-background hover:bg-muted/40 font-normal px-2.5 h-8 rounded-lg cursor-pointer",
            widthClassName,
            className
          )}
        >
          <span className="flex items-center gap-2 truncate">
            {value && options.find((option) => option.value === value)?.icon}
            <span>
              {value
                ? options.find((option) => option.value === value)?.label
                : placeholder}
            </span>
          </span>
          <ChevronsUpDown className="ml-2 size-3.5 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className={cn("p-0", widthClassName)} align="start">
        <Command>
          <CommandInput placeholder={searchPlaceholder} className="h-8 text-xs" />
          <CommandList>
            <CommandEmpty className="text-xs">{emptyText}</CommandEmpty>
            {Object.entries(groupedOptions).map(([groupName, groupOpts]) => (
              <CommandGroup key={groupName} heading={groupName || undefined}>
                {groupOpts.map((option) => (
                  <CommandItem
                    key={option.value}
                    value={option.value}
                    onSelect={() => {
                      // Directly pass original option.value to preserve case formatting
                      onValueChange(option.value)
                      setOpen(false)
                    }}
                  >
                    <Check
                      className={cn(
                        "mr-2 size-3.5",
                        value === option.value ? "opacity-100" : "opacity-0"
                      )}
                    />
                    {option.icon && <span className="mr-1.5 flex shrink-0 items-center justify-center">{option.icon}</span>}
                    <span className="truncate">{option.label}</span>
                  </CommandItem>
                ))}
              </CommandGroup>
            ))}
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  )
}
