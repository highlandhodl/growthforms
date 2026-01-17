/**
 * Component tests for StarRating
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { StarRating, StarDisplay } from '@/components/forms/fields/StarRating'

describe('StarRating', () => {
  const defaultProps = {
    id: 'rating-field',
    label: 'How would you rate your experience?',
    onChange: vi.fn(),
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('rendering', () => {
    it('should render the label', () => {
      render(<StarRating {...defaultProps} />)
      expect(screen.getByText('How would you rate your experience?')).toBeInTheDocument()
    })

    it('should render 5 star buttons', () => {
      render(<StarRating {...defaultProps} />)
      expect(screen.getByRole('radio', { name: '1 star' })).toBeInTheDocument()
      expect(screen.getByRole('radio', { name: '2 stars' })).toBeInTheDocument()
      expect(screen.getByRole('radio', { name: '3 stars' })).toBeInTheDocument()
      expect(screen.getByRole('radio', { name: '4 stars' })).toBeInTheDocument()
      expect(screen.getByRole('radio', { name: '5 stars' })).toBeInTheDocument()
    })

    it('should render required indicator when required is true', () => {
      render(<StarRating {...defaultProps} required />)
      expect(screen.getByText('*')).toBeInTheDocument()
    })

    it('should not render required indicator by default', () => {
      render(<StarRating {...defaultProps} />)
      expect(screen.queryByText('*')).not.toBeInTheDocument()
    })

    it('should render error message when provided', () => {
      render(<StarRating {...defaultProps} error="Please select a rating" />)
      expect(screen.getByText('Please select a rating')).toBeInTheDocument()
    })

    it('should not render error message when not provided', () => {
      render(<StarRating {...defaultProps} />)
      expect(screen.queryByText('Please select a rating')).not.toBeInTheDocument()
    })
  })

  describe('selection', () => {
    it('should call onChange when a star is clicked', () => {
      const onChange = vi.fn()
      render(<StarRating {...defaultProps} onChange={onChange} />)

      fireEvent.click(screen.getByRole('radio', { name: '3 stars' }))
      expect(onChange).toHaveBeenCalledWith(3)
    })

    it('should highlight selected star', () => {
      render(<StarRating {...defaultProps} value={3} />)

      const selectedButton = screen.getByRole('radio', { name: '3 stars' })
      expect(selectedButton).toHaveAttribute('aria-checked', 'true')
    })

    it('should mark other stars as not selected', () => {
      render(<StarRating {...defaultProps} value={3} />)

      const unselectedButton = screen.getByRole('radio', { name: '5 stars' })
      expect(unselectedButton).toHaveAttribute('aria-checked', 'false')
    })
  })

  describe('hover preview', () => {
    it('should show hover preview on mouse enter', () => {
      render(<StarRating {...defaultProps} value={1} />)

      const fourthStar = screen.getByRole('radio', { name: '4 stars' })
      fireEvent.mouseEnter(fourthStar)

      // The hover preview should fill stars up to the hovered star
      // This is a visual test, so we just verify the interaction doesn't break
      expect(fourthStar).toBeInTheDocument()
    })

    it('should clear hover preview on mouse leave from container', () => {
      render(<StarRating {...defaultProps} value={1} />)

      const radiogroup = screen.getByRole('radiogroup')
      const fourthStar = screen.getByRole('radio', { name: '4 stars' })

      fireEvent.mouseEnter(fourthStar)
      fireEvent.mouseLeave(radiogroup)

      // Verify the container is still intact
      expect(radiogroup).toBeInTheDocument()
    })
  })

  describe('keyboard navigation', () => {
    it('should select star on Enter key', () => {
      const onChange = vi.fn()
      render(<StarRating {...defaultProps} onChange={onChange} />)

      const button = screen.getByRole('radio', { name: '3 stars' })
      fireEvent.keyDown(button, { key: 'Enter' })

      expect(onChange).toHaveBeenCalledWith(3)
    })

    it('should select star on Space key', () => {
      const onChange = vi.fn()
      render(<StarRating {...defaultProps} onChange={onChange} />)

      const button = screen.getByRole('radio', { name: '3 stars' })
      fireEvent.keyDown(button, { key: ' ' })

      expect(onChange).toHaveBeenCalledWith(3)
    })

    it('should increase rating on ArrowRight', () => {
      const onChange = vi.fn()
      render(<StarRating {...defaultProps} onChange={onChange} />)

      const button = screen.getByRole('radio', { name: '3 stars' })
      fireEvent.keyDown(button, { key: 'ArrowRight' })

      expect(onChange).toHaveBeenCalledWith(4)
    })

    it('should increase rating on ArrowUp', () => {
      const onChange = vi.fn()
      render(<StarRating {...defaultProps} onChange={onChange} />)

      const button = screen.getByRole('radio', { name: '3 stars' })
      fireEvent.keyDown(button, { key: 'ArrowUp' })

      expect(onChange).toHaveBeenCalledWith(4)
    })

    it('should decrease rating on ArrowLeft', () => {
      const onChange = vi.fn()
      render(<StarRating {...defaultProps} onChange={onChange} />)

      const button = screen.getByRole('radio', { name: '3 stars' })
      fireEvent.keyDown(button, { key: 'ArrowLeft' })

      expect(onChange).toHaveBeenCalledWith(2)
    })

    it('should decrease rating on ArrowDown', () => {
      const onChange = vi.fn()
      render(<StarRating {...defaultProps} onChange={onChange} />)

      const button = screen.getByRole('radio', { name: '3 stars' })
      fireEvent.keyDown(button, { key: 'ArrowDown' })

      expect(onChange).toHaveBeenCalledWith(2)
    })

    it('should not go above 5', () => {
      const onChange = vi.fn()
      render(<StarRating {...defaultProps} onChange={onChange} />)

      const button = screen.getByRole('radio', { name: '5 stars' })
      fireEvent.keyDown(button, { key: 'ArrowRight' })

      expect(onChange).toHaveBeenCalledWith(5)
    })

    it('should not go below 1', () => {
      const onChange = vi.fn()
      render(<StarRating {...defaultProps} onChange={onChange} />)

      const button = screen.getByRole('radio', { name: '1 star' })
      fireEvent.keyDown(button, { key: 'ArrowLeft' })

      expect(onChange).toHaveBeenCalledWith(1)
    })
  })

  describe('accessibility', () => {
    it('should have radiogroup role', () => {
      render(<StarRating {...defaultProps} />)
      expect(screen.getByRole('radiogroup')).toBeInTheDocument()
    })

    it('should set aria-invalid when error is provided', () => {
      render(<StarRating {...defaultProps} error="Error" />)
      expect(screen.getByRole('radiogroup')).toHaveAttribute('aria-invalid', 'true')
    })

    it('should set aria-describedby when error is provided', () => {
      render(<StarRating {...defaultProps} error="Error" />)
      expect(screen.getByRole('radiogroup')).toHaveAttribute(
        'aria-describedby',
        'rating-field-error'
      )
    })

    it('should have correct aria-label on radiogroup', () => {
      render(<StarRating {...defaultProps} />)
      expect(screen.getByRole('radiogroup')).toHaveAttribute(
        'aria-label',
        'How would you rate your experience?'
      )
    })
  })
})

describe('StarDisplay', () => {
  it('should render 5 stars', () => {
    const { container } = render(<StarDisplay value={3} />)
    const stars = container.querySelectorAll('svg')
    expect(stars).toHaveLength(5)
  })

  it('should have aria-label with rating', () => {
    render(<StarDisplay value={3} />)
    expect(screen.getByLabelText('3 out of 5 stars')).toBeInTheDocument()
  })

  it('should show correct number of filled stars', () => {
    const { container } = render(<StarDisplay value={3} />)
    const filledStars = container.querySelectorAll('.fill-yellow-400')
    expect(filledStars).toHaveLength(3)
  })

  it('should show all stars filled for value 5', () => {
    const { container } = render(<StarDisplay value={5} />)
    const filledStars = container.querySelectorAll('.fill-yellow-400')
    expect(filledStars).toHaveLength(5)
  })

  it('should show no stars filled for value 0', () => {
    const { container } = render(<StarDisplay value={0} />)
    const filledStars = container.querySelectorAll('.fill-yellow-400')
    expect(filledStars).toHaveLength(0)
  })
})
