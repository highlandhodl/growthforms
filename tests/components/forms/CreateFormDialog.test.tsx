/**
 * Component tests for CreateFormDialog
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { CreateFormDialog } from '@/components/forms/CreateFormDialog'

describe('CreateFormDialog', () => {
  const defaultProps = {
    open: true,
    onOpenChange: vi.fn(),
    onFormCreated: vi.fn(),
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('rendering', () => {
    it('should render dialog title', () => {
      render(<CreateFormDialog {...defaultProps} />)
      expect(screen.getByText('Create New Form')).toBeInTheDocument()
    })

    it('should render dialog description', () => {
      render(<CreateFormDialog {...defaultProps} />)
      expect(
        screen.getByText('Choose a template to get started with your new form.')
      ).toBeInTheDocument()
    })

    it('should render Customer Details template card', () => {
      render(<CreateFormDialog {...defaultProps} />)
      expect(screen.getByText('Customer Details')).toBeInTheDocument()
      expect(
        screen.getByText('Capture contact information from potential customers')
      ).toBeInTheDocument()
    })

    it('should render Feedback template card', () => {
      render(<CreateFormDialog {...defaultProps} />)
      expect(screen.getByText('Feedback')).toBeInTheDocument()
      expect(
        screen.getByText('Collect customer satisfaction ratings and comments')
      ).toBeInTheDocument()
    })

    it('should not render when closed', () => {
      render(<CreateFormDialog {...defaultProps} open={false} />)
      expect(screen.queryByText('Create New Form')).not.toBeInTheDocument()
    })
  })

  describe('template selection', () => {
    it('should call onFormCreated when Customer Details is clicked', async () => {
      const onFormCreated = vi.fn()
      render(<CreateFormDialog {...defaultProps} onFormCreated={onFormCreated} />)

      const card = screen.getByRole('button', { name: 'Create Customer Details form' })
      fireEvent.click(card)

      await waitFor(() => {
        expect(onFormCreated).toHaveBeenCalledTimes(1)
      })

      const formData = onFormCreated.mock.calls[0][0]
      expect(formData.title).toBe('Customer Details')
      expect(formData.template).toBe('customer-details')
    })

    it('should call onFormCreated when Feedback is clicked', async () => {
      const onFormCreated = vi.fn()
      render(<CreateFormDialog {...defaultProps} onFormCreated={onFormCreated} />)

      const card = screen.getByRole('button', { name: 'Create Feedback form' })
      fireEvent.click(card)

      await waitFor(() => {
        expect(onFormCreated).toHaveBeenCalledTimes(1)
      })

      const formData = onFormCreated.mock.calls[0][0]
      expect(formData.title).toBe('Feedback')
      expect(formData.template).toBe('feedback')
    })

    it('should close dialog after template selection', async () => {
      const onOpenChange = vi.fn()
      render(<CreateFormDialog {...defaultProps} onOpenChange={onOpenChange} />)

      const card = screen.getByRole('button', { name: 'Create Customer Details form' })
      fireEvent.click(card)

      await waitFor(() => {
        expect(onOpenChange).toHaveBeenCalledWith(false)
      })
    })

    it('should create form with correct fields for Customer Details', async () => {
      const onFormCreated = vi.fn()
      render(<CreateFormDialog {...defaultProps} onFormCreated={onFormCreated} />)

      const card = screen.getByRole('button', { name: 'Create Customer Details form' })
      fireEvent.click(card)

      await waitFor(() => {
        expect(onFormCreated).toHaveBeenCalled()
      })

      const formData = onFormCreated.mock.calls[0][0]
      expect(formData.fields).toHaveLength(4)
      expect(formData.fields[0].label).toBe('Full Name')
      expect(formData.fields[1].label).toBe('Email Address')
    })

    it('should create form with correct fields for Feedback', async () => {
      const onFormCreated = vi.fn()
      render(<CreateFormDialog {...defaultProps} onFormCreated={onFormCreated} />)

      const card = screen.getByRole('button', { name: 'Create Feedback form' })
      fireEvent.click(card)

      await waitFor(() => {
        expect(onFormCreated).toHaveBeenCalled()
      })

      const formData = onFormCreated.mock.calls[0][0]
      expect(formData.fields).toHaveLength(3)
      expect(formData.fields.some((f: { type: string }) => f.type === 'star-rating')).toBe(true)
      expect(formData.fields.some((f: { type: string }) => f.type === 'nps-score')).toBe(true)
    })
  })

  describe('keyboard navigation', () => {
    it('should select template on Enter key', async () => {
      const onFormCreated = vi.fn()
      render(<CreateFormDialog {...defaultProps} onFormCreated={onFormCreated} />)

      const card = screen.getByRole('button', { name: 'Create Customer Details form' })
      fireEvent.keyDown(card, { key: 'Enter' })

      await waitFor(() => {
        expect(onFormCreated).toHaveBeenCalledTimes(1)
      })
    })

    it('should select template on Space key', async () => {
      const onFormCreated = vi.fn()
      render(<CreateFormDialog {...defaultProps} onFormCreated={onFormCreated} />)

      const card = screen.getByRole('button', { name: 'Create Feedback form' })
      fireEvent.keyDown(card, { key: ' ' })

      await waitFor(() => {
        expect(onFormCreated).toHaveBeenCalledTimes(1)
      })
    })
  })

  describe('accessibility', () => {
    it('should have button role on template cards', () => {
      render(<CreateFormDialog {...defaultProps} />)
      const cards = screen.getAllByRole('button', { name: /Create.*form/ })
      expect(cards).toHaveLength(2)
    })

    it('should have descriptive aria-labels', () => {
      render(<CreateFormDialog {...defaultProps} />)
      expect(
        screen.getByRole('button', { name: 'Create Customer Details form' })
      ).toBeInTheDocument()
      expect(
        screen.getByRole('button', { name: 'Create Feedback form' })
      ).toBeInTheDocument()
    })

    it('should be focusable', () => {
      render(<CreateFormDialog {...defaultProps} />)
      const cards = screen.getAllByRole('button', { name: /Create.*form/ })
      cards.forEach((card) => {
        expect(card).toHaveAttribute('tabIndex', '0')
      })
    })
  })
})
