/**
 * Component tests for Header
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Header } from '@/components/layout/Header'

describe('Header', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('rendering', () => {
    it('should render the application title', () => {
      render(<Header />)
      expect(screen.getByText('GrowthForms')).toBeInTheDocument()
    })

    it('should render as a header element', () => {
      render(<Header />)
      expect(screen.getByRole('banner')).toBeInTheDocument()
    })

    it('should render the Create Form button', () => {
      render(<Header />)
      expect(screen.getByRole('button', { name: /create form/i })).toBeInTheDocument()
    })

    it('should render the Plus icon', () => {
      const { container } = render(<Header />)
      const svg = container.querySelector('svg')
      expect(svg).toBeInTheDocument()
    })
  })

  describe('interaction', () => {
    it('should call onCreateFormClick when Create Form button is clicked', () => {
      const onCreateFormClick = vi.fn()
      render(<Header onCreateFormClick={onCreateFormClick} />)

      fireEvent.click(screen.getByRole('button', { name: /create form/i }))

      expect(onCreateFormClick).toHaveBeenCalledTimes(1)
    })

    it('should not throw when Create Form is clicked without handler', () => {
      render(<Header />)

      expect(() => {
        fireEvent.click(screen.getByRole('button', { name: /create form/i }))
      }).not.toThrow()
    })
  })

  describe('styling', () => {
    it('should have a border', () => {
      render(<Header />)
      const header = screen.getByRole('banner')
      expect(header).toHaveClass('border-b')
    })

    it('should have padding', () => {
      render(<Header />)
      const header = screen.getByRole('banner')
      expect(header).toHaveClass('px-6')
    })
  })
})
