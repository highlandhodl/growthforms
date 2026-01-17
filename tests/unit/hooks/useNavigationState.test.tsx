/**
 * Unit tests for src/hooks/useNavigationState.ts
 */
import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useNavigationState } from '@/hooks/useNavigationState'
import { STORAGE_KEYS } from '@/types'

describe('useNavigationState', () => {
  describe('initial state', () => {
    it('should start with isCollapsed as false by default', () => {
      const { result } = renderHook(() => useNavigationState())
      expect(result.current.isCollapsed).toBe(false)
    })

    it('should load collapsed state from localStorage', () => {
      localStorage.setItem(STORAGE_KEYS.SIDEBAR_COLLAPSED, 'true')

      const { result } = renderHook(() => useNavigationState())
      expect(result.current.isCollapsed).toBe(true)
    })
  })

  describe('toggleCollapsed', () => {
    it('should toggle from false to true', () => {
      const { result } = renderHook(() => useNavigationState())
      expect(result.current.isCollapsed).toBe(false)

      act(() => {
        result.current.toggleCollapsed()
      })

      expect(result.current.isCollapsed).toBe(true)
    })

    it('should toggle from true to false', () => {
      localStorage.setItem(STORAGE_KEYS.SIDEBAR_COLLAPSED, 'true')

      const { result } = renderHook(() => useNavigationState())
      expect(result.current.isCollapsed).toBe(true)

      act(() => {
        result.current.toggleCollapsed()
      })

      expect(result.current.isCollapsed).toBe(false)
    })

    it('should toggle multiple times', () => {
      const { result } = renderHook(() => useNavigationState())

      act(() => {
        result.current.toggleCollapsed()
      })
      expect(result.current.isCollapsed).toBe(true)

      act(() => {
        result.current.toggleCollapsed()
      })
      expect(result.current.isCollapsed).toBe(false)

      act(() => {
        result.current.toggleCollapsed()
      })
      expect(result.current.isCollapsed).toBe(true)
    })
  })

  describe('setCollapsed', () => {
    it('should set collapsed to true', () => {
      const { result } = renderHook(() => useNavigationState())

      act(() => {
        result.current.setCollapsed(true)
      })

      expect(result.current.isCollapsed).toBe(true)
    })

    it('should set collapsed to false', () => {
      localStorage.setItem(STORAGE_KEYS.SIDEBAR_COLLAPSED, 'true')

      const { result } = renderHook(() => useNavigationState())

      act(() => {
        result.current.setCollapsed(false)
      })

      expect(result.current.isCollapsed).toBe(false)
    })

    it('should set same value without change', () => {
      const { result } = renderHook(() => useNavigationState())

      act(() => {
        result.current.setCollapsed(false)
      })

      expect(result.current.isCollapsed).toBe(false)
    })
  })

  describe('persistence', () => {
    it('should persist collapsed state to localStorage when toggled', () => {
      const { result } = renderHook(() => useNavigationState())

      act(() => {
        result.current.toggleCollapsed()
      })

      expect(localStorage.getItem(STORAGE_KEYS.SIDEBAR_COLLAPSED)).toBe('true')
    })

    it('should persist collapsed state to localStorage when set', () => {
      const { result } = renderHook(() => useNavigationState())

      act(() => {
        result.current.setCollapsed(true)
      })

      expect(localStorage.getItem(STORAGE_KEYS.SIDEBAR_COLLAPSED)).toBe('true')
    })

    it('should persist false state to localStorage', () => {
      localStorage.setItem(STORAGE_KEYS.SIDEBAR_COLLAPSED, 'true')

      const { result } = renderHook(() => useNavigationState())

      act(() => {
        result.current.setCollapsed(false)
      })

      expect(localStorage.getItem(STORAGE_KEYS.SIDEBAR_COLLAPSED)).toBe('false')
    })
  })

  describe('return value stability', () => {
    it('should return stable function references', () => {
      const { result, rerender } = renderHook(() => useNavigationState())

      const toggleCollapsed1 = result.current.toggleCollapsed
      const setCollapsed1 = result.current.setCollapsed

      rerender()

      expect(result.current.toggleCollapsed).toBe(toggleCollapsed1)
      expect(result.current.setCollapsed).toBe(setCollapsed1)
    })
  })
})
