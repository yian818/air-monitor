import { useState, useEffect } from 'react'

export type DebouncedFunction<T extends (...args: any[]) => any> = {
  (...args: Parameters<T>): void
  cancel: () => void
  flush: (...args: Parameters<T>) => void
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number,
  immediate: boolean = false
): DebouncedFunction<T> {
  let timeoutId: ReturnType<typeof setTimeout> | null = null
  let lastArgs: Parameters<T> | null = null

  const later = () => {
    timeoutId = null
    if (!immediate && lastArgs) {
      func(...lastArgs)
      lastArgs = null
    }
  }

  const debounced = (...args: Parameters<T>) => {
    lastArgs = args

    if (timeoutId !== null) {
      clearTimeout(timeoutId)
    }

    if (immediate && timeoutId === null) {
      func(...args)
      lastArgs = null
    }

    timeoutId = setTimeout(later, wait)
  }

  debounced.cancel = () => {
    if (timeoutId !== null) {
      clearTimeout(timeoutId)
      timeoutId = null
    }
    lastArgs = null
  }

  debounced.flush = (...args: Parameters<T>) => {
    debounced.cancel()
    func(...args)
  }

  return debounced as DebouncedFunction<T>
}

export function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value)

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value)
    }, delay)

    return () => {
      clearTimeout(handler)
    }
  }, [value, delay])

  return debouncedValue
}
