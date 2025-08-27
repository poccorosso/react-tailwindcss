import * as React from 'react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from '@/components/ui/dropdown-menu'
import { cn } from '@/utils/cn'

export interface MultiSelectOption {
  value: string
  label: string
  disabled?: boolean
}

interface MultiSelectProps {
  options: MultiSelectOption[]
  value: string[]
  onChange: (value: string[]) => void
  placeholder?: string
  maxDisplay?: number
  className?: string
  disabled?: boolean
}

export function MultiSelect({
  options,
  value,
  onChange,
  placeholder = 'Select items...',
  maxDisplay = 2,
  className,
  disabled = false,
}: MultiSelectProps) {
  const [open, setOpen] = useState(false)

  const selectedOptions = options.filter(option => value.includes(option.value))
  const selectedCount = selectedOptions.length

  const handleSelect = (optionValue: string) => {
    const newValue = value.includes(optionValue)
      ? value.filter(v => v !== optionValue)
      : [...value, optionValue]
    onChange(newValue)
  }

  const handleSelectAll = () => {
    const allValues = options.filter(opt => !opt.disabled).map(opt => opt.value)
    onChange(selectedCount === allValues.length ? [] : allValues)
  }

  const getDisplayText = () => {
    if (selectedCount === 0) {
      return placeholder
    }

    if (selectedCount <= maxDisplay) {
      return selectedOptions.map(opt => opt.label).join(', ')
    }

    const firstOption = selectedOptions[0]?.label || ''
    const remainingCount = selectedCount - 1
    return `${firstOption} +${remainingCount}`
  }

  const allSelectableOptions = options.filter(opt => !opt.disabled)
  const isAllSelected = allSelectableOptions.length > 0 && 
    allSelectableOptions.every(opt => value.includes(opt.value))

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className={cn(
            'w-full justify-between text-left font-normal',
            selectedCount === 0 && 'text-muted-foreground',
            className
          )}
          disabled={disabled}
        >
          <span className="truncate">{getDisplayText()}</span>
          <svg
            className={cn(
              'ml-2 h-4 w-4 shrink-0 opacity-50 transition-transform',
              open && 'rotate-180'
            )}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-full min-w-[200px]" align="start">
        {allSelectableOptions.length > 1 && (
          <>
            <DropdownMenuCheckboxItem
              checked={isAllSelected}
              onCheckedChange={handleSelectAll}
              className="font-medium"
            >
              Select All ({allSelectableOptions.length})
            </DropdownMenuCheckboxItem>
            <DropdownMenuSeparator />
          </>
        )}
        {options.map((option) => (
          <DropdownMenuCheckboxItem
            key={option.value}
            checked={value.includes(option.value)}
            onCheckedChange={() => handleSelect(option.value)}
            disabled={option.disabled}
          >
            {option.label}
          </DropdownMenuCheckboxItem>
        ))}
        {selectedCount > 0 && (
          <>
            <DropdownMenuSeparator />
            <div className="px-2 py-1.5 text-xs text-muted-foreground">
              {selectedCount} item{selectedCount !== 1 ? 's' : ''} selected
            </div>
          </>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

// Controlled version with search
interface SearchableMultiSelectProps extends MultiSelectProps {
  searchable?: boolean
  searchPlaceholder?: string
}

export function SearchableMultiSelect({
  searchable = true,
  searchPlaceholder = 'Search...',
  ...props
}: SearchableMultiSelectProps) {
  const [searchTerm, setSearchTerm] = useState('')

  const filteredOptions = searchable
    ? props.options.filter(option =>
        option.label.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : props.options

  if (!searchable) {
    return <MultiSelect {...props} />
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          className={cn(
            'w-full justify-between text-left font-normal',
            props.value.length === 0 && 'text-muted-foreground',
            props.className
          )}
          disabled={props.disabled}
        >
          <span className="truncate">
            {props.value.length === 0
              ? props.placeholder
              : props.value.length <= (props.maxDisplay || 2)
              ? props.options
                  .filter(opt => props.value.includes(opt.value))
                  .map(opt => opt.label)
                  .join(', ')
              : `${props.options.find(opt => props.value.includes(opt.value))?.label} +${props.value.length - 1}`
            }
          </span>
          <svg className="ml-2 h-4 w-4 shrink-0 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-full min-w-[200px]" align="start">
        <div className="px-2 py-1.5">
          <input
            type="text"
            placeholder={searchPlaceholder}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-2 py-1 text-sm border rounded focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <DropdownMenuSeparator />
        {filteredOptions.map((option) => (
          <DropdownMenuCheckboxItem
            key={option.value}
            checked={props.value.includes(option.value)}
            onCheckedChange={() => {
              const newValue = props.value.includes(option.value)
                ? props.value.filter(v => v !== option.value)
                : [...props.value, option.value]
              props.onChange(newValue)
            }}
            disabled={option.disabled}
          >
            {option.label}
          </DropdownMenuCheckboxItem>
        ))}
        {filteredOptions.length === 0 && (
          <div className="px-2 py-1.5 text-sm text-muted-foreground">
            No results found
          </div>
        )}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
