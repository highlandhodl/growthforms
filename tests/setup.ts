/**
 * Vitest test setup file.
 * Configures testing environment with localStorage mock and DOM matchers.
 */
import '@testing-library/jest-dom'
import { afterEach, beforeEach, vi } from 'vitest'

/**
 * localStorage mock implementation for testing.
 */
const storageMock = {
  data: new Map<string, string>(),
  getItem(key: string): string | null {
    return this.data.get(key) ?? null
  },
  setItem(key: string, value: string): void {
    this.data.set(key, value)
  },
  removeItem(key: string): void {
    this.data.delete(key)
  },
  clear(): void {
    this.data.clear()
  },
  get length(): number {
    return this.data.size
  },
  key(index: number): string | null {
    return [...this.data.keys()][index] ?? null
  },
}

Object.defineProperty(window, 'localStorage', {
  value: storageMock,
  writable: true,
})

beforeEach(() => {
  storageMock.clear()
})

afterEach(() => {
  storageMock.clear()
  vi.clearAllMocks()
})
