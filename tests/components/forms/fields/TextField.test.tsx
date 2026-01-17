/**
 * Component tests for TextField
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { TextField } from '@/components/forms/fields/TextField'

describe('TextField', () => {
  const defaultProps = {
    id: 'text-field',
    label: 'Full Name',
    value: '',
    onChange: vi.fn(),
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('rendering', () => {
    it('should render the label', () => {
      render(<TextField {...defaultProps} />)
      expect(screen.getByText('Full Name')).toBeInTheDocument()
    })

    it('should render an input', () => {
      render(<TextField {...defaultProps} />)
      expect(screen.getByRole('textbox')).toBeInTheDocument()
    })

    it('should render with text type by default', () => {
      render(<TextField {...defaultProps} />)
      expect(screen.getByRole('textbox')).toHaveAttribute('type', 'text')
    })

    it('should render with email type when specified', () => {
      render(<TextField {...defaultProps} type="email" />)
      expect(screen.getByRole('textbox')).toHaveAttribute('type', 'email')
    })

    it('should render with tel type when specified', () => {
      render(<TextField {...defaultProps} type="tel" />)
      expect(screen.getByRole('textbox')).toHaveAttribute('type', 'tel')
    })

    it('should render placeholder when provided', () => {
      render(<TextField {...defaultProps} placeholder="Enter your name" />)
      expect(screen.getByPlaceholderText('Enter your name')).toBeInTheDocument()
    })

    it('should render required indicator when required is true', () => {
      render(<TextField {...defaultProps} required />)
      expect(screen.getByText('*')).toBeInTheDocument()
    })

    it('should not render required indicator by default', () => {
      render(<TextField {...defaultProps} />)
      expect(screen.queryByText('*')).not.toBeInTheDocument()
    })

    it('should render error message when provided', () => {
      render(<TextField {...defaultProps} error="This field is required" />)
      expect(screen.getByText('This field is required')).toBeInTheDocument()
    })

    it('should not render error message when not provided', () => {
      render(<TextField {...defaultProps} />)
      expect(screen.queryByText('This field is required')).not.toBeInTheDocument()
    })

    it('should render with provided value', () => {
      render(<TextField {...defaultProps} value="John Doe" />)
      expect(screen.getByRole('textbox')).toHaveValue('John Doe')
    })
  })

  describe('interaction', () => {
    it('should call onChange when typing', () => {
      const onChange = vi.fn()
      render(<TextField {...defaultProps} onChange={onChange} />)

      fireEvent.change(screen.getByRole('textbox'), {
        target: { value: 'New value' },
      })

      expect(onChange).toHaveBeenCalledWith('New value')
    })

    it('should call onBlur when focus leaves the input', () => {
      const onBlur = vi.fn()
      render(<TextField {...defaultProps} onBlur={onBlur} />)

      const input = screen.getByRole('textbox')
      fireEvent.focus(input)
      fireEvent.blur(input)

      expect(onBlur).toHaveBeenCalled()
    })

    it('should handle multiple changes', () => {
      const onChange = vi.fn()
      render(<TextField {...defaultProps} onChange={onChange} />)

      const input = screen.getByRole('textbox')
      fireEvent.change(input, { target: { value: 'a' } })
      fireEvent.change(input, { target: { value: 'ab' } })
      fireEvent.change(input, { target: { value: 'abc' } })

      expect(onChange).toHaveBeenCalledTimes(3)
    })
  })

  describe('accessibility', () => {
    it('should have associated label', () => {
      render(<TextField {...defaultProps} />)
      const input = screen.getByRole('textbox')
      expect(input).toHaveAttribute('id', 'text-field')
    })

    it('should set aria-invalid when error is provided', () => {
      render(<TextField {...defaultProps} error="Error" />)
      expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
    })

    it('should not set aria-invalid when no error', () => {
      render(<TextField {...defaultProps} />)
      expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'false')
    })

    it('should set aria-describedby when error is provided', () => {
      render(<TextField {...defaultProps} error="Error" />)
      expect(screen.getByRole('textbox')).toHaveAttribute(
        'aria-describedby',
        'text-field-error'
      )
    })

    it('should not set aria-describedby when no error', () => {
      render(<TextField {...defaultProps} />)
      expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-describedby')
    })
  })

  describe('error styling', () => {
    it('should apply error styling when error is provided', () => {
      render(<TextField {...defaultProps} error="Error" />)
      const input = screen.getByRole('textbox')
      expect(input).toHaveClass('border-destructive')
    })

    it('should not apply error styling when no error', () => {
      render(<TextField {...defaultProps} />)
      const input = screen.getByRole('textbox')
      expect(input).not.toHaveClass('border-destructive')
    })
  })
})
