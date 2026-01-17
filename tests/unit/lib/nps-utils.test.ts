/**
 * Unit tests for src/lib/nps-utils.ts
 */
import { describe, it, expect } from 'vitest'
import { getNPSCategory, getNPSCategoryDisplay } from '@/lib/nps-utils'
import type { NPSCategory } from '@/lib/nps-utils'

describe('getNPSCategory', () => {
  describe('detractors (0-6)', () => {
    it('should return detractor for score 0', () => {
      expect(getNPSCategory(0)).toBe('detractor')
    })

    it('should return detractor for score 1', () => {
      expect(getNPSCategory(1)).toBe('detractor')
    })

    it('should return detractor for score 3', () => {
      expect(getNPSCategory(3)).toBe('detractor')
    })

    it('should return detractor for score 6', () => {
      expect(getNPSCategory(6)).toBe('detractor')
    })
  })

  describe('passives (7-8)', () => {
    it('should return passive for score 7', () => {
      expect(getNPSCategory(7)).toBe('passive')
    })

    it('should return passive for score 8', () => {
      expect(getNPSCategory(8)).toBe('passive')
    })
  })

  describe('promoters (9-10)', () => {
    it('should return promoter for score 9', () => {
      expect(getNPSCategory(9)).toBe('promoter')
    })

    it('should return promoter for score 10', () => {
      expect(getNPSCategory(10)).toBe('promoter')
    })
  })
})

describe('getNPSCategoryDisplay', () => {
  it('should return correct display for detractor', () => {
    const result = getNPSCategoryDisplay('detractor')
    expect(result).toEqual({
      label: 'Detractor',
      variant: 'destructive',
    })
  })

  it('should return correct display for passive', () => {
    const result = getNPSCategoryDisplay('passive')
    expect(result).toEqual({
      label: 'Passive',
      variant: 'secondary',
    })
  })

  it('should return correct display for promoter', () => {
    const result = getNPSCategoryDisplay('promoter')
    expect(result).toEqual({
      label: 'Promoter',
      variant: 'default',
    })
  })

  it('should return consistent types for all categories', () => {
    const categories: NPSCategory[] = ['detractor', 'passive', 'promoter']
    categories.forEach((category) => {
      const result = getNPSCategoryDisplay(category)
      expect(typeof result.label).toBe('string')
      expect(typeof result.variant).toBe('string')
    })
  })
})
