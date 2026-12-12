import { useEffect, useState } from 'react'

/**
 * State'i LocalStorage ile senkron tutan hook.
 * Sayfa yenilense bile veriler kaybolmaz.
 */
export default function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const stored = localStorage.getItem(key)
      if (stored) return JSON.parse(stored)
      return typeof initialValue === 'function' ? initialValue() : initialValue
    } catch {
      return typeof initialValue === 'function' ? initialValue() : initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* LocalStorage kullanılamıyorsa sessizce geç */
    }
  }, [key, value])

  return [value, setValue]
}
