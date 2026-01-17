/**
 * Integration tests for form creation workflow.
 * Tests the full flow from template selection to form saving.
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { useState } from 'react'
import { CreateFormDialog } from '@/components/forms/CreateFormDialog'
import { FormRenderer } from '@/components/forms/FormRenderer'
import { useForms } from '@/hooks/useForms'
import { getForms } from '@/lib/storage'
import type { Form } from '@/types'

// Test wrapper that simulates the full form creation flow
function FormCreationTestWrapper() {
  const {
    forms,
    createForm,
    activeFormId,
    activeForm,
    setActiveFormId,
    updateFormTitle,
  } = useForms()
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleFormCreated = (formData: Omit<Form, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newForm = createForm(formData)
    setActiveFormId(newForm.id)
  }

  return (
    <div>
      <button onClick={() => setIsDialogOpen(true)}>Create Form</button>

      <CreateFormDialog
        open={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        onFormCreated={handleFormCreated}
      />

      <div data-testid="form-count">Forms: {forms.length}</div>

      {activeForm && (
        <FormRenderer
          form={activeForm}
          onSubmit={vi.fn()}
          onUpdateTitle={(title) => updateFormTitle(activeFormId!, title)}
        />
      )}
    </div>
  )
}

describe('Form Creation Workflow', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('creating a form from template', () => {
    it('should open dialog when Create Form button is clicked', async () => {
      render(<FormCreationTestWrapper />)

      fireEvent.click(screen.getByText('Create Form'))

      await waitFor(() => {
        expect(screen.getByText('Create New Form')).toBeInTheDocument()
      })
    })

    it('should create Customer Details form from template', async () => {
      render(<FormCreationTestWrapper />)

      expect(screen.getByTestId('form-count')).toHaveTextContent('Forms: 0')

      fireEvent.click(screen.getByText('Create Form'))

      await waitFor(() => {
        expect(screen.getByText('Customer Details')).toBeInTheDocument()
      })

      fireEvent.click(screen.getByRole('button', { name: 'Create Customer Details form' }))

      await waitFor(() => {
        expect(screen.getByTestId('form-count')).toHaveTextContent('Forms: 1')
      })
    })

    it('should create Feedback form from template', async () => {
      render(<FormCreationTestWrapper />)

      fireEvent.click(screen.getByText('Create Form'))

      await waitFor(() => {
        expect(screen.getByText('Feedback')).toBeInTheDocument()
      })

      fireEvent.click(screen.getByRole('button', { name: 'Create Feedback form' }))

      await waitFor(() => {
        expect(screen.getByTestId('form-count')).toHaveTextContent('Forms: 1')
      })
    })

    it('should close dialog after selecting template', async () => {
      render(<FormCreationTestWrapper />)

      fireEvent.click(screen.getByText('Create Form'))

      await waitFor(() => {
        expect(screen.getByText('Create New Form')).toBeInTheDocument()
      })

      fireEvent.click(screen.getByRole('button', { name: 'Create Customer Details form' }))

      await waitFor(() => {
        expect(screen.queryByText('Create New Form')).not.toBeInTheDocument()
      })
    })

    it('should render the created form', async () => {
      render(<FormCreationTestWrapper />)

      fireEvent.click(screen.getByText('Create Form'))

      await waitFor(() => {
        expect(screen.getByText('Customer Details')).toBeInTheDocument()
      })

      fireEvent.click(screen.getByRole('button', { name: 'Create Customer Details form' }))

      // The FormRenderer should now show the form
      await waitFor(() => {
        expect(screen.getByLabelText(/Full Name/)).toBeInTheDocument()
      })
    })

    it('should persist created form to localStorage', async () => {
      render(<FormCreationTestWrapper />)

      fireEvent.click(screen.getByText('Create Form'))

      await waitFor(() => {
        expect(screen.getByText('Customer Details')).toBeInTheDocument()
      })

      fireEvent.click(screen.getByRole('button', { name: 'Create Customer Details form' }))

      await waitFor(() => {
        const storedForms = getForms()
        expect(storedForms).toHaveLength(1)
        expect(storedForms[0].title).toBe('Customer Details')
      })
    })
  })

  describe('form has correct fields', () => {
    it('should have correct fields for Customer Details template', async () => {
      render(<FormCreationTestWrapper />)

      fireEvent.click(screen.getByText('Create Form'))

      await waitFor(() => {
        expect(screen.getByText('Customer Details')).toBeInTheDocument()
      })

      fireEvent.click(screen.getByRole('button', { name: 'Create Customer Details form' }))

      await waitFor(() => {
        expect(screen.getByLabelText(/Full Name/)).toBeInTheDocument()
        expect(screen.getByLabelText(/Email Address/)).toBeInTheDocument()
        expect(screen.getByLabelText(/Phone Number/)).toBeInTheDocument()
        expect(screen.getByLabelText(/Company Name/)).toBeInTheDocument()
      })
    })

    it('should have correct fields for Feedback template', async () => {
      render(<FormCreationTestWrapper />)

      fireEvent.click(screen.getByText('Create Form'))

      await waitFor(() => {
        expect(screen.getByText('Feedback')).toBeInTheDocument()
      })

      fireEvent.click(screen.getByRole('button', { name: 'Create Feedback form' }))

      await waitFor(() => {
        expect(
          screen.getByRole('radiogroup', { name: /How would you rate your experience/ })
        ).toBeInTheDocument()
        expect(
          screen.getByRole('radiogroup', { name: /How likely are you to recommend us/ })
        ).toBeInTheDocument()
        expect(screen.getByLabelText(/Any additional comments/)).toBeInTheDocument()
      })
    })
  })

  describe('creating multiple forms', () => {
    it('should allow creating multiple forms', async () => {
      render(<FormCreationTestWrapper />)

      // Create first form
      fireEvent.click(screen.getByText('Create Form'))
      await waitFor(() => {
        expect(screen.getByText('Customer Details')).toBeInTheDocument()
      })
      fireEvent.click(screen.getByRole('button', { name: 'Create Customer Details form' }))

      await waitFor(() => {
        expect(screen.getByTestId('form-count')).toHaveTextContent('Forms: 1')
      })

      // Create second form
      fireEvent.click(screen.getByText('Create Form'))
      await waitFor(() => {
        expect(screen.getByText('Feedback')).toBeInTheDocument()
      })
      fireEvent.click(screen.getByRole('button', { name: 'Create Feedback form' }))

      await waitFor(() => {
        expect(screen.getByTestId('form-count')).toHaveTextContent('Forms: 2')
      })
    })
  })
})
