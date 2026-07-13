import { describe, it, expect } from 'vitest'
import { 
  isBrowser, 
  isNode, 
  isWechatMiniProgram, 
  isWechatBrowser,
  isMobile,
  isTablet,
  isDesktop,
  isDevelopment,
  isProduction,
  isTouchSupport,
  getEnvType,
  getDeviceType,
  getBrowserName,
  isIOS,
  isAndroid
} from './index'

describe('env.ts', () => {
  describe('isBrowser', () => {
    it('should return true in browser environment', () => {
      expect(isBrowser()).toBe(true)
    })
  })

  describe('isNode', () => {
    it('should return false in browser environment', () => {
      expect(isNode()).toBe(false)
    })
  })

  describe('isWechatMiniProgram', () => {
    it('should return false in test environment', () => {
      expect(isWechatMiniProgram()).toBe(false)
    })
  })

  describe('isWechatBrowser', () => {
    it('should return false in test environment', () => {
      expect(isWechatBrowser()).toBe(false)
    })
  })

  describe('isMobile', () => {
    it('should detect mobile based on viewport', () => {
      const originalWidth = window.innerWidth
      
      Object.defineProperty(window, 'innerWidth', {
        value: 375,
        writable: true
      })
      
      expect(isMobile()).toBe(true)
      
      Object.defineProperty(window, 'innerWidth', {
        value: originalWidth,
        writable: true
      })
    })
  })

  describe('isTablet', () => {
    it('should detect tablet based on viewport', () => {
      const originalWidth = window.innerWidth
      
      Object.defineProperty(window, 'innerWidth', {
        value: 800,
        writable: true
      })
      
      expect(isTablet()).toBe(true)
      
      Object.defineProperty(window, 'innerWidth', {
        value: originalWidth,
        writable: true
      })
    })
  })

  describe('isDesktop', () => {
    it('should return true for desktop viewport', () => {
      const originalWidth = window.innerWidth
      
      Object.defineProperty(window, 'innerWidth', {
        value: 1920,
        writable: true
      })
      
      expect(isDesktop()).toBe(true)
      
      Object.defineProperty(window, 'innerWidth', {
        value: originalWidth,
        writable: true
      })
    })
  })

  describe('isDevelopment', () => {
    it('should return true in development environment', () => {
      expect(isDevelopment()).toBe(true)
    })
  })

  describe('isProduction', () => {
    it('should return false in development environment', () => {
      expect(isProduction()).toBe(false)
    })
  })

  describe('isTouchSupport', () => {
    it('should detect touch support', () => {
      expect(typeof isTouchSupport()).toBe('boolean')
    })
  })

  describe('getEnvType', () => {
    it('should return browser in test environment', () => {
      expect(getEnvType()).toBe('browser')
    })
  })

  describe('getDeviceType', () => {
    it('should return desktop for large viewport', () => {
      const originalWidth = window.innerWidth
      
      Object.defineProperty(window, 'innerWidth', {
        value: 1920,
        writable: true
      })
      
      expect(getDeviceType()).toBe('desktop')
      
      Object.defineProperty(window, 'innerWidth', {
        value: originalWidth,
        writable: true
      })
    })
  })

  describe('getBrowserName', () => {
    it('should return browser name', () => {
      const name = getBrowserName()
      expect(['chrome', 'firefox', 'safari', 'edge', 'ie', 'unknown']).toContain(name)
    })
  })

  describe('isIOS', () => {
    it('should return false in test environment', () => {
      expect(isIOS()).toBe(false)
    })
  })

  describe('isAndroid', () => {
    it('should return false in test environment', () => {
      expect(isAndroid()).toBe(false)
    })
  })
})