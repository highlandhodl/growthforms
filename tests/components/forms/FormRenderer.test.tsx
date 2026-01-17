/**
 * Component tests for FormRenderer
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FormRenderer } from '@/components/forms/FormRenderer'
import type { Form } from '@/types'

// Helper to create a test form
function createTestForm(overrides: Partial<Form> = {}): Form {
  return {
    id: 'test-form-id',
    title: 'Test Form',
    description: 'A test form description',
    fields: [
      {
        id: 'field-1',
        type: 'text',
        label: 'Full Name',
        placeholder: 'Enter your name',
        required: true,
        order: 1,
      },
      {
        id: 'field-2',
        type: 'email',
        label: 'Email',
        placeholder: 'you@example.com',
        required: true,
        order: 2,
      },
    ],
    createdAt: '2026-01-17T12:00:00.000Z',
    updatedAt: '2026-01-17T12:00:00.000Z',
    status: 'draft',
    ...overrides,
  }
}

describe('FormRenderer', () => {
  const defaultProps = {
    form: createTestForm(),
    onSubmit: vi.fn(),
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('rendering', () => {
    it('should render form title', () => {
      render(<FormRenderer {...defaultProps} />)
      expect(screen.getByText('Test Form')).toBeInTheDocument()
    })

    it('should render form description', () => {
      render(<FormRenderer {...defaultProps} />)
      expect(screen.getByText('A test form description')).toBeInTheDocument()
    })

    it('should render all fields', () => {
      render(<FormRenderer {...defaultProps} />)
      expect(screen.getByText('Full Name')).toBeInTheDocument()
      expect(screen.getByText('Email')).toBeInTheDocument()
    })

    it('should render submit button', () => {
      render(<FormRenderer {...defaultProps} />)
      expect(screen.getByRole('button', { name: 'Submit' })).toBeInTheDocument()
    })

    it('should render fields in order', () => {
      const form = createTestForm({
        fields: [
          { id: 'f1', type: 'text', label: 'Field Three', required: false, order: 3 },
          { id: 'f2', type: 'text', label: 'Field One', required: false, order: 1 },
          { id: 'f3', type: 'text', label: 'Field Two', required: false, order: 2 },
        ],
      })
      render(<FormRenderer {...defaultProps} form={form} />)

      const inputs = screen.getAllByRole('textbox')
      expect(inputs).toHaveLength(3)
    })

    it('should not render description if not provided', () => {
      const form = createTestForm({ description: undefined })
      render(<FormRenderer {...defaultProps} form={form} />)
      expect(screen.queryByText('A test form description')).not.toBeInTheDocument()
    })
  })

  describe('field types', () => {
    it('should render text field', () => {
      const form = createTestForm({
        fields: [
          { id: 'f1', type: 'text', label: 'Text Field', required: false, order: 1 },
        ],
      })
      render(<FormRenderer {...defaultProps} form={form} />)
      expect(screen.getByLabelText(/Text Field/)).toBeInTheDocument()
    })

    it('should render email field', () => {
      const form = createTestForm({
        fields: [
          { id: 'f1', type: 'email', label: 'Email Field', required: false, order: 1 },
        ],
      })
      render(<FormRenderer {...defaultProps} form={form} />)
      expect(screen.getByLabelText(/Email Field/)).toHaveAttribute('type', 'email')
    })

    it('should render tel field', () => {
      const form = createTestForm({
        fields: [
          { id: 'f1', type: 'tel', label: 'Phone Field', required: false, order: 1 },
        ],
      })
      render(<FormRenderer {...defaultProps} form={form} />)
      expect(screen.getByLabelText(/Phone Field/)).toHaveAttribute('type', 'tel')
    })

    it('should render textarea field', () => {
      const form = createTestForm({
        fields: [
          { id: 'f1', type: 'textarea', label: 'Comments', required: false, order: 1 },
        ],
      })
      render(<FormRenderer {...defaultProps} form={form} />)
      expect(screen.getByLabelText(/Comments/)).toBeInTheDocument()
    })

    it('should render star rating field', () => {
      const form = createTestForm({
        fields: [
          { id: 'f1', type: 'star-rating', label: 'Rating', required: false, order: 1 },
        ],
      })
      render(<FormRenderer {...defaultProps} form={form} />)
      expect(screen.getByRole('radiogroup', { name: /Rating/ })).toBeInTheDocument()
    })

    it('should render NPS score field', () => {
      const form = createTestForm({
        fields: [
          { id: 'f1', type: 'nps-score', label: 'NPS Score', required: false, order: 1 },
        ],
      })
      render(<FormRenderer {...defaultProps} form={form} />)
      expect(screen.getByRole('radiogroup', { name: /NPS Score/ })).toBeInTheDocument()
    })
  })

  describe('validation', () => {
    it('should show error for required field when submitted empty', async () => {
      render(<FormRenderer {...defaultProps} />)

      fireEvent.click(screen.getByRole('button', { name: 'Submit' }))

      await waitFor(() => {
        expect(screen.getAllByText('This field is required')).toHaveLength(2)
      })
    })

    it('should show email validation error', async () => {
      const form = createTestForm({
        fields: [
          { id: 'f1', type: 'email', label: 'Email', required: true, order: 1 },
        ],
      })
      render(<FormRenderer {...defaultProps} form={form} />)

      const input = screen.getByLabelText(/Email/)
      await userEvent.type(input, 'invalid-email')
      fireEvent.blur(input)

      await waitFor(() => {
        expect(screen.getByText('Please enter a valid email address')).toBeInTheDocument()
      })
    })

    it('should clear error when user starts typing', async () => {
      render(<FormRenderer {...defaultProps} />)

      fireEvent.click(screen.getByRole('button', { name: 'Submit' }))

      await waitFor(() => {
        expect(screen.getAllByText('This field is required')).toHaveLength(2)
      })

      const input = screen.getByLabelText(/Full Name/)
      await userEvent.type(input, 'John')

      await waitFor(() => {
        expect(screen.getAllByText('This field is required')).toHaveLength(1)
      })
    })

    it('should not submit with validation errors', async () => {
      const onSubmit = vi.fn()
      render(<FormRenderer {...defaultProps} onSubmit={onSubmit} />)

      fireEvent.click(screen.getByRole('button', { name: 'Submit' }))

      await waitFor(() => {
        expect(onSubmit).not.toHaveBeenCalled()
      })
    })
  })

  describe('submission', () => {
    it('should call onSubmit with form values', async () => {
      const onSubmit = vi.fn()
      render(<FormRenderer {...defaultProps} onSubmit={onSubmit} />)

      await userEvent.type(screen.getByLabelText(/Full Name/), 'John Doe')
      await userEvent.type(screen.getByLabelText(/Email/), 'john@example.com')

      fireEvent.click(screen.getByRole('button', { name: 'Submit' }))

      await waitFor(() => {
        expect(onSubmit).toHaveBeenCalledWith({
          'field-1': 'John Doe',
          'field-2': 'john@example.com',
        })
      })
    })

    it('should show success message after submission', async () => {
      render(<FormRenderer {...defaultProps} />)

      await userEvent.type(screen.getByLabelText(/Full Name/), 'John Doe')
      await userEvent.type(screen.getByLabelText(/Email/), 'john@example.com')

      fireEvent.click(screen.getByRole('button', { name: 'Submit' }))

      await waitFor(() => {
        expect(screen.getByText('Thank you!')).toBeInTheDocument()
      })
    })

    it('should show submit another response button after submission', async () => {
      render(<FormRenderer {...defaultProps} />)

      await userEvent.type(screen.getByLabelText(/Full Name/), 'John Doe')
      await userEvent.type(screen.getByLabelText(/Email/), 'john@example.com')

      fireEvent.click(screen.getByRole('button', { name: 'Submit' }))

      await waitFor(() => {
        expect(
          screen.getByRole('button', { name: 'Submit another response' })
        ).toBeInTheDocument()
      })
    })

    it('should reset form when clicking submit another response', async () => {
      render(<FormRenderer {...defaultProps} />)

      await userEvent.type(screen.getByLabelText(/Full Name/), 'John Doe')
      await userEvent.type(screen.getByLabelText(/Email/), 'john@example.com')

      fireEvent.click(screen.getByRole('button', { name: 'Submit' }))

      await waitFor(() => {
        expect(screen.getByText('Thank you!')).toBeInTheDocument()
      })

      fireEvent.click(screen.getByRole('button', { name: 'Submit another response' }))

      await waitFor(() => {
        expect(screen.getByLabelText(/Full Name/)).toHaveValue('')
      })
    })
  })

  describe('title editing', () => {
    it('should show edit button when onUpdateTitle is provided', () => {
      render(<FormRenderer {...defaultProps} onUpdateTitle={vi.fn()} />)
      expect(screen.getByRole('button', { name: 'Edit form title' })).toBeInTheDocument()
    })

    it('should not show edit button when onUpdateTitle is not provided', () => {
      render(<FormRenderer {...defaultProps} />)
      expect(screen.queryByRole('button', { name: 'Edit form title' })).not.toBeInTheDocument()
    })

    it('should show input when edit button is clicked', async () => {
      render(<FormRenderer {...defaultProps} onUpdateTitle={vi.fn()} />)

      fireEvent.click(screen.getByRole('button', { name: 'Edit form title' }))

      await waitFor(() => {
        expect(screen.getByDisplayValue('Test Form')).toBeInTheDocument()
      })
    })

    it('should call onUpdateTitle when title is saved', async () => {
      const onUpdateTitle = vi.fn()
      render(<FormRenderer {...defaultProps} onUpdateTitle={onUpdateTitle} />)

      fireEvent.click(screen.getByRole('button', { name: 'Edit form title' }))

      const input = screen.getByDisplayValue('Test Form')
      await userEvent.clear(input)
      await userEvent.type(input, 'New Title')
      fireEvent.blur(input)

      await waitFor(() => {
        expect(onUpdateTitle).toHaveBeenCalledWith('New Title')
      })
    })
  })
})
