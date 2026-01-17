/**
 * Component tests for TextareaField
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { TextareaField } from '@/components/forms/fields/TextareaField'

describe('TextareaField', () => {
  const defaultProps = {
    id: 'textarea-field',
    label: 'Any additional comments?',
    value: '',
    onChange: vi.fn(),
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('rendering', () => {
    it('should render the label', () => {
      render(<TextareaField {...defaultProps} />)
      expect(screen.getByText('Any additional comments?')).toBeInTheDocument()
    })

    it('should render a textarea', () => {
      render(<TextareaField {...defaultProps} />)
      expect(screen.getByRole('textbox')).toBeInTheDocument()
    })

    it('should render placeholder when provided', () => {
      render(<TextareaField {...defaultProps} placeholder="Share your thoughts..." />)
      expect(screen.getByPlaceholderText('Share your thoughts...')).toBeInTheDocument()
    })

    it('should render required indicator when required is true', () => {
      render(<TextareaField {...defaultProps} required />)
      expect(screen.getByText('*')).toBeInTheDocument()
    })

    it('should not render required indicator by default', () => {
      render(<TextareaField {...defaultProps} />)
      expect(screen.queryByText('*')).not.toBeInTheDocument()
    })

    it('should render error message when provided', () => {
      render(<TextareaField {...defaultProps} error="This field is required" />)
      expect(screen.getByText('This field is required')).toBeInTheDocument()
    })

    it('should not render error message when not provided', () => {
      render(<TextareaField {...defaultProps} />)
      expect(screen.queryByText('This field is required')).not.toBeInTheDocument()
    })

    it('should render with provided value', () => {
      render(<TextareaField {...defaultProps} value="Some comments here" />)
      expect(screen.getByRole('textbox')).toHaveValue('Some comments here')
    })

    it('should have 4 rows', () => {
      render(<TextareaField {...defaultProps} />)
      expect(screen.getByRole('textbox')).toHaveAttribute('rows', '4')
    })
  })

  describe('interaction', () => {
    it('should call onChange when typing', () => {
      const onChange = vi.fn()
      render(<TextareaField {...defaultProps} onChange={onChange} />)

      fireEvent.change(screen.getByRole('textbox'), {
        target: { value: 'New comment' },
      })

      expect(onChange).toHaveBeenCalledWith('New comment')
    })

    it('should call onBlur when focus leaves the textarea', () => {
      const onBlur = vi.fn()
      render(<TextareaField {...defaultProps} onBlur={onBlur} />)

      const textarea = screen.getByRole('textbox')
      fireEvent.focus(textarea)
      fireEvent.blur(textarea)

      expect(onBlur).toHaveBeenCalled()
    })

    it('should handle multiline input', () => {
      const onChange = vi.fn()
      render(<TextareaField {...defaultProps} onChange={onChange} />)

      fireEvent.change(screen.getByRole('textbox'), {
        target: { value: 'Line 1\nLine 2\nLine 3' },
      })

      expect(onChange).toHaveBeenCalledWith('Line 1\nLine 2\nLine 3')
    })

    it('should handle multiple changes', () => {
      const onChange = vi.fn()
      render(<TextareaField {...defaultProps} onChange={onChange} />)

      const textarea = screen.getByRole('textbox')
      fireEvent.change(textarea, { target: { value: 'a' } })
      fireEvent.change(textarea, { target: { value: 'ab' } })
      fireEvent.change(textarea, { target: { value: 'abc' } })

      expect(onChange).toHaveBeenCalledTimes(3)
    })
  })

  describe('accessibility', () => {
    it('should have associated label', () => {
      render(<TextareaField {...defaultProps} />)
      const textarea = screen.getByRole('textbox')
      expect(textarea).toHaveAttribute('id', 'textarea-field')
    })

    it('should set aria-invalid when error is provided', () => {
      render(<TextareaField {...defaultProps} error="Error" />)
      expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'true')
    })

    it('should not set aria-invalid when no error', () => {
      render(<TextareaField {...defaultProps} />)
      expect(screen.getByRole('textbox')).toHaveAttribute('aria-invalid', 'false')
    })

    it('should set aria-describedby when error is provided', () => {
      render(<TextareaField {...defaultProps} error="Error" />)
      expect(screen.getByRole('textbox')).toHaveAttribute(
        'aria-describedby',
        'textarea-field-error'
      )
    })

    it('should not set aria-describedby when no error', () => {
      render(<TextareaField {...defaultProps} />)
      expect(screen.getByRole('textbox')).not.toHaveAttribute('aria-describedby')
    })
  })

  describe('error styling', () => {
    it('should apply error styling when error is provided', () => {
      render(<TextareaField {...defaultProps} error="Error" />)
      const textarea = screen.getByRole('textbox')
      expect(textarea).toHaveClass('border-destructive')
    })

    it('should not apply error styling when no error', () => {
      render(<TextareaField {...defaultProps} />)
      const textarea = screen.getByRole('textbox')
      expect(textarea).not.toHaveClass('border-destructive')
    })
  })
})
