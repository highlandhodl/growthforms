/**
 * Integration tests for form submission workflow.
 * Tests the full flow from form rendering to response storage.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { FormRenderer } from '@/components/forms/FormRenderer'
import { SubmissionsView } from '@/components/forms/SubmissionsView'
import { saveForm, saveResponse, getResponses } from '@/lib/storage'
import type { Form, FormResponse } from '@/types'

// Create a simple test form
function createTestForm(): Form {
  return {
    id: 'test-form-id',
    title: 'Feedback Form',
    description: 'Please provide your feedback',
    fields: [
      {
        id: 'name-field',
        type: 'text',
        label: 'Your Name',
        placeholder: 'Enter your name',
        required: true,
        order: 1,
      },
      {
        id: 'email-field',
        type: 'email',
        label: 'Email Address',
        placeholder: 'you@example.com',
        required: true,
        order: 2,
      },
      {
        id: 'rating-field',
        type: 'star-rating',
        label: 'Overall Rating',
        required: true,
        order: 3,
      },
      {
        id: 'nps-field',
        type: 'nps-score',
        label: 'How likely to recommend?',
        required: true,
        order: 4,
      },
      {
        id: 'comments-field',
        type: 'textarea',
        label: 'Additional Comments',
        placeholder: 'Share your thoughts...',
        required: false,
        order: 5,
      },
    ],
    createdAt: '2026-01-17T12:00:00.000Z',
    updatedAt: '2026-01-17T12:00:00.000Z',
    status: 'published',
  }
}

describe('Form Submission Workflow', () => {
  let testForm: Form

  beforeEach(() => {
    vi.clearAllMocks()
    testForm = createTestForm()
    saveForm(testForm)
  })

  describe('form rendering', () => {
    it('should render form with all fields', () => {
      const onSubmit = vi.fn()
      render(<FormRenderer form={testForm} onSubmit={onSubmit} />)

      expect(screen.getByLabelText(/Your Name/)).toBeInTheDocument()
      expect(screen.getByLabelText(/Email Address/)).toBeInTheDocument()
      expect(screen.getByRole('radiogroup', { name: /Overall Rating/ })).toBeInTheDocument()
      expect(screen.getByRole('radiogroup', { name: /How likely to recommend/ })).toBeInTheDocument()
      expect(screen.getByLabelText(/Additional Comments/)).toBeInTheDocument()
    })
  })

  describe('form validation', () => {
    it('should validate required fields before submission', async () => {
      const onSubmit = vi.fn()
      render(<FormRenderer form={testForm} onSubmit={onSubmit} />)

      fireEvent.click(screen.getByRole('button', { name: 'Submit' }))

      await waitFor(() => {
        const errors = screen.getAllByText(/required|select/i)
        expect(errors.length).toBeGreaterThan(0)
      })

      expect(onSubmit).not.toHaveBeenCalled()
    })
  })

  describe('form submission', () => {
    it('should submit form with valid data', async () => {
      const onSubmit = vi.fn()
      render(<FormRenderer form={testForm} onSubmit={onSubmit} />)

      // Fill in text fields
      await userEvent.type(screen.getByLabelText(/Your Name/), 'John Doe')
      await userEvent.type(screen.getByLabelText(/Email Address/), 'john@example.com')

      // Select star rating
      fireEvent.click(screen.getByRole('radio', { name: '4 stars' }))

      // Select NPS score
      fireEvent.click(screen.getByRole('radio', { name: 'Score 9' }))

      // Add optional comment
      await userEvent.type(screen.getByLabelText(/Additional Comments/), 'Great service!')

      // Submit
      fireEvent.click(screen.getByRole('button', { name: 'Submit' }))

      await waitFor(() => {
        expect(onSubmit).toHaveBeenCalledWith({
          'name-field': 'John Doe',
          'email-field': 'john@example.com',
          'rating-field': 4,
          'nps-field': 9,
          'comments-field': 'Great service!',
        })
      })
    })

    it('should show success message after submission', async () => {
      const onSubmit = vi.fn()
      render(<FormRenderer form={testForm} onSubmit={onSubmit} />)

      await userEvent.type(screen.getByLabelText(/Your Name/), 'Jane')
      await userEvent.type(screen.getByLabelText(/Email Address/), 'jane@test.com')
      fireEvent.click(screen.getByRole('radio', { name: '5 stars' }))
      fireEvent.click(screen.getByRole('radio', { name: 'Score 10' }))

      fireEvent.click(screen.getByRole('button', { name: 'Submit' }))

      await waitFor(() => {
        expect(screen.getByText('Thank you!')).toBeInTheDocument()
        expect(screen.getByText('Your response has been submitted successfully.')).toBeInTheDocument()
      })
    })

    it('should allow resetting form after submission', async () => {
      const onSubmit = vi.fn()
      render(<FormRenderer form={testForm} onSubmit={onSubmit} />)

      await userEvent.type(screen.getByLabelText(/Your Name/), 'Test')
      await userEvent.type(screen.getByLabelText(/Email Address/), 'test@test.com')
      fireEvent.click(screen.getByRole('radio', { name: '3 stars' }))
      fireEvent.click(screen.getByRole('radio', { name: 'Score 7' }))

      fireEvent.click(screen.getByRole('button', { name: 'Submit' }))

      await waitFor(() => {
        expect(screen.getByText('Thank you!')).toBeInTheDocument()
      })

      fireEvent.click(screen.getByRole('button', { name: 'Submit another response' }))

      await waitFor(() => {
        expect(screen.getByLabelText(/Your Name/)).toHaveValue('')
      })
    })
  })

  describe('submissions view', () => {
    it('should display empty state when no submissions', () => {
      render(<SubmissionsView form={testForm} submissions={[]} />)
      expect(screen.getByText('No submissions yet')).toBeInTheDocument()
    })

    it('should display submissions in table', () => {
      const submissions: FormResponse[] = [
        {
          id: 'response-1',
          formId: testForm.id,
          answers: {
            'name-field': 'Alice',
            'email-field': 'alice@test.com',
            'rating-field': 4,
            'nps-field': 8,
            'comments-field': 'Good experience',
          },
          submittedAt: '2026-01-17T14:30:00.000Z',
        },
      ]

      render(<SubmissionsView form={testForm} submissions={submissions} />)

      expect(screen.getByText('Alice')).toBeInTheDocument()
      expect(screen.getByText('alice@test.com')).toBeInTheDocument()
      expect(screen.getByLabelText('4 out of 5 stars')).toBeInTheDocument()
      expect(screen.getByText('Passive')).toBeInTheDocument() // NPS 8 is Passive
    })

    it('should display multiple submissions', () => {
      const submissions: FormResponse[] = [
        {
          id: 'response-1',
          formId: testForm.id,
          answers: { 'name-field': 'User 1', 'email-field': 'user1@test.com' },
          submittedAt: '2026-01-17T10:00:00.000Z',
        },
        {
          id: 'response-2',
          formId: testForm.id,
          answers: { 'name-field': 'User 2', 'email-field': 'user2@test.com' },
          submittedAt: '2026-01-17T11:00:00.000Z',
        },
      ]

      render(<SubmissionsView form={testForm} submissions={submissions} />)

      expect(screen.getByText('User 1')).toBeInTheDocument()
      expect(screen.getByText('User 2')).toBeInTheDocument()
    })

    it('should show NPS categories correctly', () => {
      const submissions: FormResponse[] = [
        {
          id: 'r1',
          formId: testForm.id,
          answers: { 'name-field': 'Happy User', 'nps-field': 9 },
          submittedAt: '2026-01-17T10:00:00.000Z',
        },
        {
          id: 'r2',
          formId: testForm.id,
          answers: { 'name-field': 'Unhappy User', 'nps-field': 4 },
          submittedAt: '2026-01-17T11:00:00.000Z',
        },
      ]

      render(<SubmissionsView form={testForm} submissions={submissions} />)

      expect(screen.getByText('Promoter')).toBeInTheDocument()
      expect(screen.getByText('Detractor')).toBeInTheDocument()
    })
  })

  describe('data persistence', () => {
    it('should persist form to localStorage', () => {
      const storedForm = saveForm(testForm)
      expect(storedForm).toBe(true)
    })

    it('should persist response to localStorage', () => {
      const response: FormResponse = {
        id: 'response-1',
        formId: testForm.id,
        answers: {
          'name-field': 'Test User',
          'email-field': 'test@test.com',
        },
        submittedAt: new Date().toISOString(),
      }

      saveResponse(response)

      const stored = getResponses(testForm.id)
      expect(stored).toHaveLength(1)
      expect(stored[0].answers['name-field']).toBe('Test User')
    })
  })
})
