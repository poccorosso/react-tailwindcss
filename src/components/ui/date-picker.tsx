import * as React from 'react'
import { format, isValid, parse } from 'date-fns'
import { DayPicker } from 'react-day-picker'
import { cn } from '@/utils/cn'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { TextField } from '@/components/ui/text-field'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'

import 'react-day-picker/dist/style.css'

interface DatePickerProps {
  value?: Date
  onChange?: (date: Date | undefined) => void
  placeholder?: string
  disabled?: boolean
  error?: boolean
  helperText?: string
  label?: string
  required?: boolean
  minDate?: Date
  maxDate?: Date
  dateFormat?: string
  className?: string
}

export function DatePicker({
  value,
  onChange,
  placeholder = 'Select date...',
  disabled = false,
  error = false,
  helperText,
  label,
  required = false,
  minDate,
  maxDate,
  dateFormat = 'yyyy-MM-dd',
  className,
}: DatePickerProps) {
  const [open, setOpen] = React.useState(false)
  const [inputValue, setInputValue] = React.useState('')

  React.useEffect(() => {
    if (value && isValid(value)) {
      setInputValue(format(value, dateFormat))
    } else {
      setInputValue('')
    }
  }, [value, dateFormat])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value
    setInputValue(newValue)

    // Try to parse the input value
    const parsedDate = parse(newValue, dateFormat, new Date())
    if (isValid(parsedDate)) {
      onChange?.(parsedDate)
    } else if (newValue === '') {
      onChange?.(undefined)
    }
  }

  const handleDateSelect = (date: Date | undefined) => {
    onChange?.(date)
    setOpen(false)
  }

  const handleInputBlur = () => {
    // Validate and format the input on blur
    if (inputValue) {
      const parsedDate = parse(inputValue, dateFormat, new Date())
      if (isValid(parsedDate)) {
        setInputValue(format(parsedDate, dateFormat))
      } else {
        // Reset to previous valid value or empty
        if (value && isValid(value)) {
          setInputValue(format(value, dateFormat))
        } else {
          setInputValue('')
          onChange?.(undefined)
        }
      }
    }
  }

  return (
    <div className={className}>
      <DropdownMenu open={open} onOpenChange={setOpen}>
        <DropdownMenuTrigger asChild>
          <div>
            <TextField
              label={label}
              value={inputValue}
              onChange={handleInputChange}
              onBlur={handleInputBlur}
              placeholder={placeholder}
              disabled={disabled}
              error={error}
              helperText={helperText}
              required={required}
              endIcon={
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              }
              onEndIconClick={() => !disabled && setOpen(!open)}
            />
          </div>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-auto p-0" align="start">
          <Card>
            <CardContent className="p-3">
              <DayPicker
                mode="single"
                selected={value}
                onSelect={handleDateSelect}
                disabled={[
                  ...(minDate ? [{ before: minDate }] : []),
                  ...(maxDate ? [{ after: maxDate }] : []),
                ]}
                className="rdp-custom"
                classNames={{
                  months: 'flex flex-col sm:flex-row space-y-4 sm:space-x-4 sm:space-y-0',
                  month: 'space-y-4',
                  caption: 'flex justify-center pt-1 relative items-center',
                  caption_label: 'text-sm font-medium',
                  nav: 'space-x-1 flex items-center',
                  nav_button: cn(
                    'inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border border-input bg-background hover:bg-accent hover:text-accent-foreground h-7 w-7 p-0'
                  ),
                  nav_button_previous: 'absolute left-1',
                  nav_button_next: 'absolute right-1',
                  table: 'w-full border-collapse space-y-1',
                  head_row: 'flex',
                  head_cell: 'text-muted-foreground rounded-md w-9 font-normal text-[0.8rem]',
                  row: 'flex w-full mt-2',
                  cell: 'text-center text-sm p-0 relative [&:has([aria-selected])]:bg-accent first:[&:has([aria-selected])]:rounded-l-md last:[&:has([aria-selected])]:rounded-r-md focus-within:relative focus-within:z-20',
                  day: cn(
                    'inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 hover:bg-accent hover:text-accent-foreground h-9 w-9 p-0 font-normal aria-selected:opacity-100'
                  ),
                  day_selected: 'bg-primary text-primary-foreground hover:bg-primary hover:text-primary-foreground focus:bg-primary focus:text-primary-foreground',
                  day_today: 'bg-accent text-accent-foreground',
                  day_outside: 'text-muted-foreground opacity-50',
                  day_disabled: 'text-muted-foreground opacity-50',
                  day_range_middle: 'aria-selected:bg-accent aria-selected:text-accent-foreground',
                  day_hidden: 'invisible',
                }}
              />
            </CardContent>
          </Card>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}

interface DateTimePickerProps extends Omit<DatePickerProps, 'dateFormat'> {
  showTime?: boolean
  timeFormat?: '12h' | '24h'
  minuteStep?: number
}

export function DateTimePicker({
  value,
  onChange,
  placeholder = 'Select date and time...',
  showTime = true,
  timeFormat = '24h',
  minuteStep = 15,
  ...datePickerProps
}: DateTimePickerProps) {
  const [timeValue, setTimeValue] = React.useState('')

  React.useEffect(() => {
    if (value && isValid(value)) {
      const timeStr = timeFormat === '12h' 
        ? format(value, 'hh:mm a')
        : format(value, 'HH:mm')
      setTimeValue(timeStr)
    } else {
      setTimeValue('')
    }
  }, [value, timeFormat])

  const handleDateChange = (date: Date | undefined) => {
    if (date && timeValue) {
      // Parse the time and combine with date
      const timePattern = timeFormat === '12h' ? 'hh:mm a' : 'HH:mm'
      const parsedTime = parse(timeValue, timePattern, new Date())
      
      if (isValid(parsedTime)) {
        const combinedDateTime = new Date(date)
        combinedDateTime.setHours(parsedTime.getHours())
        combinedDateTime.setMinutes(parsedTime.getMinutes())
        onChange?.(combinedDateTime)
      } else {
        onChange?.(date)
      }
    } else {
      onChange?.(date)
    }
  }

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTimeValue = e.target.value
    setTimeValue(newTimeValue)

    if (value && newTimeValue) {
      const timePattern = timeFormat === '12h' ? 'hh:mm a' : 'HH:mm'
      const parsedTime = parse(newTimeValue, timePattern, new Date())
      
      if (isValid(parsedTime)) {
        const combinedDateTime = new Date(value)
        combinedDateTime.setHours(parsedTime.getHours())
        combinedDateTime.setMinutes(parsedTime.getMinutes())
        onChange?.(combinedDateTime)
      }
    }
  }

  const generateTimeOptions = () => {
    const options = []
    for (let hour = 0; hour < 24; hour++) {
      for (let minute = 0; minute < 60; minute += minuteStep) {
        const time = new Date()
        time.setHours(hour, minute, 0, 0)
        const timeStr = timeFormat === '12h' 
          ? format(time, 'hh:mm a')
          : format(time, 'HH:mm')
        options.push(timeStr)
      }
    }
    return options
  }

  return (
    <div className="space-y-4">
      <DatePicker
        {...datePickerProps}
        value={value}
        onChange={handleDateChange}
        placeholder={placeholder}
        dateFormat="yyyy-MM-dd"
      />
      
      {showTime && (
        <TextField
          label="Time"
          value={timeValue}
          onChange={handleTimeChange}
          placeholder={timeFormat === '12h' ? '12:00 PM' : '12:00'}
          endIcon={
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          }
        />
      )}
    </div>
  )
}
