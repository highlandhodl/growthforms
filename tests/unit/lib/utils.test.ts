/**
 * Unit tests for src/lib/utils.ts
 */
import { describe, it, expect } from 'vitest'
import { cn } from '@/lib/utils'

describe('cn', () => {
  it('should merge class names', () => {
    expect(cn('foo', 'bar')).toBe('foo bar')
  })

  it('should handle conditional classes', () => {
    const condition = false
    expect(cn('foo', condition && 'bar', 'baz')).toBe('foo baz')
  })

  it('should handle undefined values', () => {
    expect(cn('foo', undefined, 'bar')).toBe('foo bar')
  })

  it('should handle null values', () => {
    expect(cn('foo', null, 'bar')).toBe('foo bar')
  })

  it('should handle empty strings', () => {
    expect(cn('foo', '', 'bar')).toBe('foo bar')
  })

  it('should handle array of classes', () => {
    expect(cn(['foo', 'bar'])).toBe('foo bar')
  })

  it('should handle object notation', () => {
    expect(cn({ foo: true, bar: false, baz: true })).toBe('foo baz')
  })

  it('should merge Tailwind classes correctly', () => {
    // tailwind-merge should handle conflicting utility classes
    expect(cn('px-2', 'px-4')).toBe('px-4')
  })

  it('should merge responsive Tailwind classes correctly', () => {
    expect(cn('text-sm', 'md:text-lg', 'text-base')).toBe('md:text-lg text-base')
  })

  it('should handle no arguments', () => {
    expect(cn()).toBe('')
  })
})
