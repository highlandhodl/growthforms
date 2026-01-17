/**
 * Component tests for NPSScore
 */
import { describe, it, expect, vi } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { NPSScore } from '@/components/forms/fields/NPSScore'

describe('NPSScore', () => {
  const defaultProps = {
    id: 'nps-field',
    label: 'How likely are you to recommend us?',
    onChange: vi.fn(),
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('rendering', () => {
    it('should render the label', () => {
      render(<NPSScore {...defaultProps} />)
      expect(screen.getByText('How likely are you to recommend us?')).toBeInTheDocument()
    })

    it('should render 11 score buttons (0-10)', () => {
      render(<NPSScore {...defaultProps} />)
      for (let i = 0; i <= 10; i++) {
        expect(screen.getByRole('radio', { name: `Score ${i}` })).toBeInTheDocument()
      }
    })

    it('should render required indicator when required is true', () => {
      render(<NPSScore {...defaultProps} required />)
      expect(screen.getByText('*')).toBeInTheDocument()
    })

    it('should not render required indicator by default', () => {
      render(<NPSScore {...defaultProps} />)
      expect(screen.queryByText('*')).not.toBeInTheDocument()
    })

    it('should render legend text', () => {
      render(<NPSScore {...defaultProps} />)
      expect(screen.getByText('Not at all likely')).toBeInTheDocument()
      expect(screen.getByText('Extremely likely')).toBeInTheDocument()
    })

    it('should render error message when provided', () => {
      render(<NPSScore {...defaultProps} error="Please select a score" />)
      expect(screen.getByText('Please select a score')).toBeInTheDocument()
    })

    it('should not render error message when not provided', () => {
      render(<NPSScore {...defaultProps} />)
      expect(screen.queryByText('Please select a score')).not.toBeInTheDocument()
    })
  })

  describe('selection', () => {
    it('should call onChange when a score is clicked', () => {
      const onChange = vi.fn()
      render(<NPSScore {...defaultProps} onChange={onChange} />)

      fireEvent.click(screen.getByRole('radio', { name: 'Score 5' }))
      expect(onChange).toHaveBeenCalledWith(5)
    })

    it('should highlight selected score', () => {
      render(<NPSScore {...defaultProps} value={7} />)

      const selectedButton = screen.getByRole('radio', { name: 'Score 7' })
      expect(selectedButton).toHaveAttribute('aria-checked', 'true')
    })

    it('should mark other scores as not selected', () => {
      render(<NPSScore {...defaultProps} value={7} />)

      const unselectedButton = screen.getByRole('radio', { name: 'Score 5' })
      expect(unselectedButton).toHaveAttribute('aria-checked', 'false')
    })
  })

  describe('keyboard navigation', () => {
    it('should select score on Enter key', () => {
      const onChange = vi.fn()
      render(<NPSScore {...defaultProps} onChange={onChange} />)

      const button = screen.getByRole('radio', { name: 'Score 5' })
      fireEvent.keyDown(button, { key: 'Enter' })

      expect(onChange).toHaveBeenCalledWith(5)
    })

    it('should select score on Space key', () => {
      const onChange = vi.fn()
      render(<NPSScore {...defaultProps} onChange={onChange} />)

      const button = screen.getByRole('radio', { name: 'Score 5' })
      fireEvent.keyDown(button, { key: ' ' })

      expect(onChange).toHaveBeenCalledWith(5)
    })

    it('should increase score on ArrowRight', () => {
      const onChange = vi.fn()
      render(<NPSScore {...defaultProps} onChange={onChange} />)

      const button = screen.getByRole('radio', { name: 'Score 5' })
      fireEvent.keyDown(button, { key: 'ArrowRight' })

      expect(onChange).toHaveBeenCalledWith(6)
    })

    it('should increase score on ArrowUp', () => {
      const onChange = vi.fn()
      render(<NPSScore {...defaultProps} onChange={onChange} />)

      const button = screen.getByRole('radio', { name: 'Score 5' })
      fireEvent.keyDown(button, { key: 'ArrowUp' })

      expect(onChange).toHaveBeenCalledWith(6)
    })

    it('should decrease score on ArrowLeft', () => {
      const onChange = vi.fn()
      render(<NPSScore {...defaultProps} onChange={onChange} />)

      const button = screen.getByRole('radio', { name: 'Score 5' })
      fireEvent.keyDown(button, { key: 'ArrowLeft' })

      expect(onChange).toHaveBeenCalledWith(4)
    })

    it('should decrease score on ArrowDown', () => {
      const onChange = vi.fn()
      render(<NPSScore {...defaultProps} onChange={onChange} />)

      const button = screen.getByRole('radio', { name: 'Score 5' })
      fireEvent.keyDown(button, { key: 'ArrowDown' })

      expect(onChange).toHaveBeenCalledWith(4)
    })

    it('should not go above 10', () => {
      const onChange = vi.fn()
      render(<NPSScore {...defaultProps} onChange={onChange} />)

      const button = screen.getByRole('radio', { name: 'Score 10' })
      fireEvent.keyDown(button, { key: 'ArrowRight' })

      expect(onChange).toHaveBeenCalledWith(10)
    })

    it('should not go below 0', () => {
      const onChange = vi.fn()
      render(<NPSScore {...defaultProps} onChange={onChange} />)

      const button = screen.getByRole('radio', { name: 'Score 0' })
      fireEvent.keyDown(button, { key: 'ArrowLeft' })

      expect(onChange).toHaveBeenCalledWith(0)
    })
  })

  describe('accessibility', () => {
    it('should have radiogroup role', () => {
      render(<NPSScore {...defaultProps} />)
      expect(screen.getByRole('radiogroup')).toBeInTheDocument()
    })

    it('should set aria-invalid when error is provided', () => {
      render(<NPSScore {...defaultProps} error="Error" />)
      expect(screen.getByRole('radiogroup')).toHaveAttribute('aria-invalid', 'true')
    })

    it('should set aria-describedby when error is provided', () => {
      render(<NPSScore {...defaultProps} error="Error" />)
      expect(screen.getByRole('radiogroup')).toHaveAttribute(
        'aria-describedby',
        'nps-field-error'
      )
    })

    it('should have correct aria-label on radiogroup', () => {
      render(<NPSScore {...defaultProps} />)
      expect(screen.getByRole('radiogroup')).toHaveAttribute(
        'aria-label',
        'How likely are you to recommend us?'
      )
    })
  })
})
