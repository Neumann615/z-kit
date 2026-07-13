import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { 
  formatDate, 
  debounce, 
  throttle, 
  getCountdown, 
  formatCountdown,
  getTimestamp,
  getTimestampSeconds,
  isToday,
  isYesterday,
  isThisWeek,
  isThisMonth,
  isThisYear,
  getDaysBetween,
  addDays,
  addMonths,
  addYears,
  getYearsBetween
} from './index'

describe('time.ts', () => {
  const now = new Date('2024-06-15T10:30:45')
  
  describe('formatDate', () => {
    it('should format date with default format', () => {
      expect(formatDate(now)).toBe('2024-06-15 10:30:45')
    })

    it('should format date with custom format', () => {
      expect(formatDate(now, 'YYYY/MM/DD')).toBe('2024/06/15')
      expect(formatDate(now, 'DD-MM-YYYY')).toBe('15-06-2024')
      expect(formatDate(now, 'HH:mm')).toBe('10:30')
    })

    it('should format timestamp', () => {
      const timestamp = now.getTime()
      expect(formatDate(timestamp)).toBe('2024-06-15 10:30:45')
    })
  })

  describe('debounce', () => {
    beforeEach(() => {
      vi.useFakeTimers()
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it('should delay function execution', () => {
      const fn = vi.fn()
      const debouncedFn = debounce(fn, 100)
      
      debouncedFn()
      expect(fn).not.toHaveBeenCalled()
      
      vi.advanceTimersByTime(100)
      expect(fn).toHaveBeenCalledTimes(1)
    })

    it('should reset timer on repeated calls', () => {
      const fn = vi.fn()
      const debouncedFn = debounce(fn, 100)
      
      debouncedFn()
      debouncedFn()
      debouncedFn()
      
      vi.advanceTimersByTime(50)
      expect(fn).not.toHaveBeenCalled()
      
      vi.advanceTimersByTime(60)
      expect(fn).toHaveBeenCalledTimes(1)
    })

    it('should support leading option', () => {
      const fn = vi.fn()
      const debouncedFn = debounce(fn, 100, { leading: true })
      
      debouncedFn()
      expect(fn).toHaveBeenCalledTimes(1)
      
      vi.advanceTimersByTime(100)
      expect(fn).toHaveBeenCalledTimes(1)
    })
  })

  describe('throttle', () => {
    beforeEach(() => {
      vi.useFakeTimers()
    })

    afterEach(() => {
      vi.useRealTimers()
    })

    it('should limit function execution rate', () => {
      const fn = vi.fn()
      const throttledFn = throttle(fn, 100)
      
      throttledFn()
      throttledFn()
      throttledFn()
      
      vi.advanceTimersByTime(50)
      throttledFn()
      
      vi.advanceTimersByTime(60)
      throttledFn()
      
      expect(fn).toHaveBeenCalledTimes(2)
    })

    it('should support trailing option', () => {
      const fn = vi.fn()
      const throttledFn = throttle(fn, 100, { trailing: false })
      
      throttledFn()
      throttledFn()
      
      vi.advanceTimersByTime(100)
      
      expect(fn).toHaveBeenCalledTimes(1)
    })
  })

  describe('getCountdown', () => {
    it('should get countdown to future time', () => {
      const futureTime = new Date()
      futureTime.setDate(futureTime.getDate() + 2)
      futureTime.setHours(futureTime.getHours() + 3)
      futureTime.setMinutes(futureTime.getMinutes() + 30)
      futureTime.setSeconds(futureTime.getSeconds() + 45)
      
      const countdown = getCountdown(futureTime)
      expect(countdown.days).toBe(2)
      expect(countdown.hours).toBe(3)
      expect(countdown.minutes).toBe(30)
      expect(countdown.seconds).toBe(45)
    })

    it('should return zero for past time', () => {
      const pastTime = new Date('2020-01-01')
      const countdown = getCountdown(pastTime)
      expect(countdown).toEqual({ days: 0, hours: 0, minutes: 0, seconds: 0 })
    })
  })

  describe('getTimestamp', () => {
    it('should return current timestamp', () => {
      const timestamp = getTimestamp()
      expect(typeof timestamp).toBe('number')
      expect(timestamp).toBeGreaterThan(0)
    })

    it('should return timestamp for specific date', () => {
      const date = new Date('2024-01-01')
      expect(getTimestamp(date)).toBe(date.getTime())
    })
  })

  describe('getTimestampSeconds', () => {
    it('should return timestamp in seconds', () => {
      const timestamp = getTimestampSeconds()
      expect(typeof timestamp).toBe('number')
      expect(timestamp).toBeGreaterThan(0)
    })
  })

  describe('isToday', () => {
    it('should return true for today', () => {
      expect(isToday(new Date())).toBe(true)
    })

    it('should return false for other days', () => {
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      expect(isToday(yesterday)).toBe(false)
    })
  })

  describe('isYesterday', () => {
    it('should return true for yesterday', () => {
      const yesterday = new Date()
      yesterday.setDate(yesterday.getDate() - 1)
      expect(isYesterday(yesterday)).toBe(true)
    })

    it('should return false for today', () => {
      expect(isYesterday(new Date())).toBe(false)
    })
  })

  describe('isThisWeek', () => {
    it('should return true for this week', () => {
      expect(isThisWeek(new Date())).toBe(true)
    })

    it('should return false for last week', () => {
      const lastWeek = new Date()
      lastWeek.setDate(lastWeek.getDate() - 8)
      expect(isThisWeek(lastWeek)).toBe(false)
    })
  })

  describe('isThisMonth', () => {
    it('should return true for this month', () => {
      expect(isThisMonth(new Date())).toBe(true)
    })

    it('should return false for last month', () => {
      const lastMonth = new Date()
      lastMonth.setMonth(lastMonth.getMonth() - 1)
      expect(isThisMonth(lastMonth)).toBe(false)
    })
  })

  describe('isThisYear', () => {
    it('should return true for this year', () => {
      expect(isThisYear(new Date())).toBe(true)
    })

    it('should return false for last year', () => {
      const lastYear = new Date()
      lastYear.setFullYear(lastYear.getFullYear() - 1)
      expect(isThisYear(lastYear)).toBe(false)
    })
  })

  describe('getDaysBetween', () => {
    it('should calculate days between two dates', () => {
      const date1 = new Date('2024-01-01')
      const date2 = new Date('2024-01-10')
      expect(getDaysBetween(date1, date2)).toBe(9)
    })

    it('should return absolute value', () => {
      const date1 = new Date('2024-01-10')
      const date2 = new Date('2024-01-01')
      expect(getDaysBetween(date1, date2)).toBe(9)
    })
  })

  describe('addDays', () => {
    it('should add days to date', () => {
      const date = new Date('2024-01-01')
      const result = addDays(date, 5)
      expect(result.getDate()).toBe(6)
    })

    it('should subtract days with negative value', () => {
      const date = new Date('2024-01-10')
      const result = addDays(date, -5)
      expect(result.getDate()).toBe(5)
    })
  })

  describe('addMonths', () => {
    it('should add months to date', () => {
      const date = new Date('2024-01-15')
      const result = addMonths(date, 2)
      expect(result.getMonth()).toBe(2)
    })

    it('should subtract months with negative value', () => {
      const date = new Date('2024-06-15')
      const result = addMonths(date, -3)
      expect(result.getMonth()).toBe(2)
    })
  })

  describe('addYears', () => {
    it('should add years to date', () => {
      const date = new Date('2024-06-15')
      const result = addYears(date, 2)
      expect(result.getFullYear()).toBe(2026)
    })

    it('should subtract years with negative value', () => {
      const date = new Date('2024-06-15')
      const result = addYears(date, -2)
      expect(result.getFullYear()).toBe(2022)
    })
  })

  describe('getYearsBetween', () => {
    it('should calculate years between two dates', () => {
      const start = new Date('2020-01-01')
      const end = new Date('2024-01-01')
      expect(getYearsBetween(start, end)).toBe(4)
    })

    it('should handle partial years', () => {
      const start = new Date('2020-06-15')
      const end = new Date('2024-01-15')
      expect(getYearsBetween(start, end)).toBe(3)
    })
  })
})