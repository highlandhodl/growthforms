/**
 * Component tests for SubmissionsView
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { SubmissionsView } from '@/components/forms/SubmissionsView'
import type { Form, FormResponse } from '@/types'

// Helper to create a test form
function createTestForm(overrides: Partial<Form> = {}): Form {
  return {
    id: 'test-form-id',
    title: 'Test Form',
    description: 'A test form',
    fields: [
      {
        id: 'field-1',
        type: 'text',
        label: 'Full Name',
        required: true,
        order: 1,
      },
      {
        id: 'field-2',
        type: 'email',
        label: 'Email',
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

// Helper to create a test response
function createTestResponse(overrides: Partial<FormResponse> = {}): FormResponse {
  return {
    id: 'response-1',
    formId: 'test-form-id',
    answers: {
      'field-1': 'John Doe',
      'field-2': 'john@example.com',
    },
    submittedAt: '2026-01-17T14:30:00.000Z',
    ...overrides,
  }
}

describe('SubmissionsView', () => {
  const defaultProps = {
    form: createTestForm(),
    submissions: [createTestResponse()],
  }

  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('empty state', () => {
    it('should show empty message when no submissions', () => {
      render(<SubmissionsView form={createTestForm()} submissions={[]} />)
      expect(screen.getByText('No submissions yet')).toBeInTheDocument()
    })

    it('should show helper text in empty state', () => {
      render(<SubmissionsView form={createTestForm()} submissions={[]} />)
      expect(
        screen.getByText('Submissions will appear here once the form is completed.')
      ).toBeInTheDocument()
    })
  })

  describe('table rendering', () => {
    it('should render table with submissions', () => {
      render(<SubmissionsView {...defaultProps} />)
      expect(screen.getByRole('table')).toBeInTheDocument()
    })

    it('should render date column header', () => {
      render(<SubmissionsView {...defaultProps} />)
      expect(screen.getByText('Date')).toBeInTheDocument()
    })

    it('should render field labels as column headers', () => {
      render(<SubmissionsView {...defaultProps} />)
      expect(screen.getByText('Full Name')).toBeInTheDocument()
      expect(screen.getByText('Email')).toBeInTheDocument()
    })

    it('should render submission data', () => {
      render(<SubmissionsView {...defaultProps} />)
      expect(screen.getByText('John Doe')).toBeInTheDocument()
      expect(screen.getByText('john@example.com')).toBeInTheDocument()
    })

    it('should format date in British format', () => {
      render(<SubmissionsView {...defaultProps} />)
      // 2026-01-17T14:30:00.000Z should be 17/01/2026 14:30
      expect(screen.getByText(/17\/01\/2026/)).toBeInTheDocument()
    })
  })

  describe('multiple submissions', () => {
    it('should render multiple rows', () => {
      const submissions = [
        createTestResponse({ id: 'r1', answers: { 'field-1': 'John', 'field-2': 'john@ex.com' } }),
        createTestResponse({ id: 'r2', answers: { 'field-1': 'Jane', 'field-2': 'jane@ex.com' } }),
      ]
      render(<SubmissionsView form={createTestForm()} submissions={submissions} />)

      expect(screen.getByText('John')).toBeInTheDocument()
      expect(screen.getByText('Jane')).toBeInTheDocument()
    })

    it('should sort submissions by date (newest first)', () => {
      const submissions = [
        createTestResponse({
          id: 'r1',
          submittedAt: '2026-01-17T10:00:00.000Z',
          answers: { 'field-1': 'First' },
        }),
        createTestResponse({
          id: 'r2',
          submittedAt: '2026-01-17T12:00:00.000Z',
          answers: { 'field-1': 'Second' },
        }),
      ]
      render(<SubmissionsView form={createTestForm()} submissions={submissions} />)

      const rows = screen.getAllByRole('row')
      // First row is header, second should be "Second" (newer), third should be "First"
      expect(rows[1]).toHaveTextContent('Second')
      expect(rows[2]).toHaveTextContent('First')
    })
  })

  describe('field types', () => {
    it('should show dash for empty values', () => {
      const form = createTestForm()
      const submissions = [
        createTestResponse({
          answers: { 'field-1': '', 'field-2': 'john@ex.com' },
        }),
      ]
      render(<SubmissionsView form={form} submissions={submissions} />)
      expect(screen.getByText('—')).toBeInTheDocument()
    })

    it('should render star rating with stars', () => {
      const form = createTestForm({
        fields: [
          { id: 'f1', type: 'star-rating', label: 'Rating', required: true, order: 1 },
        ],
      })
      const submissions = [
        createTestResponse({
          answers: { f1: 4 },
        }),
      ]
      render(<SubmissionsView form={form} submissions={submissions} />)
      expect(screen.getByLabelText('4 out of 5 stars')).toBeInTheDocument()
    })

    it('should render NPS score with category badge', () => {
      const form = createTestForm({
        fields: [
          { id: 'f1', type: 'nps-score', label: 'NPS', required: true, order: 1 },
        ],
      })
      const submissions = [
        createTestResponse({
          answers: { f1: 9 },
        }),
      ]
      render(<SubmissionsView form={form} submissions={submissions} />)
      expect(screen.getByText('9')).toBeInTheDocument()
      expect(screen.getByText('Promoter')).toBeInTheDocument()
    })

    it('should render NPS detractor correctly', () => {
      const form = createTestForm({
        fields: [
          { id: 'f1', type: 'nps-score', label: 'NPS', required: true, order: 1 },
        ],
      })
      const submissions = [
        createTestResponse({
          answers: { f1: 3 },
        }),
      ]
      render(<SubmissionsView form={form} submissions={submissions} />)
      expect(screen.getByText('3')).toBeInTheDocument()
      expect(screen.getByText('Detractor')).toBeInTheDocument()
    })

    it('should render NPS passive correctly', () => {
      const form = createTestForm({
        fields: [
          { id: 'f1', type: 'nps-score', label: 'NPS', required: true, order: 1 },
        ],
      })
      const submissions = [
        createTestResponse({
          answers: { f1: 7 },
        }),
      ]
      render(<SubmissionsView form={form} submissions={submissions} />)
      expect(screen.getByText('7')).toBeInTheDocument()
      expect(screen.getByText('Passive')).toBeInTheDocument()
    })
  })

  describe('long text handling', () => {
    it('should truncate long textarea content', () => {
      const longText = 'A'.repeat(150)
      const form = createTestForm({
        fields: [
          { id: 'f1', type: 'textarea', label: 'Comments', required: false, order: 1 },
        ],
      })
      const submissions = [
        createTestResponse({
          answers: { f1: longText },
        }),
      ]
      render(<SubmissionsView form={form} submissions={submissions} />)

      // Should show truncated text with ellipsis
      expect(screen.getByText(/A+\.\.\./)).toBeInTheDocument()
    })

    it('should show full text in dialog when clicked', async () => {
      const longText = 'B'.repeat(150)
      const form = createTestForm({
        fields: [
          { id: 'f1', type: 'textarea', label: 'Comments', required: false, order: 1 },
        ],
      })
      const submissions = [
        createTestResponse({
          answers: { f1: longText },
        }),
      ]
      render(<SubmissionsView form={form} submissions={submissions} />)

      // Click the truncated text button
      const truncatedButton = screen.getByText(/B+\.\.\./i)
      fireEvent.click(truncatedButton)

      await waitFor(() => {
        expect(screen.getByText('Full Comment')).toBeInTheDocument()
        expect(screen.getByText(longText)).toBeInTheDocument()
      })
    })

    it('should not truncate short text', () => {
      const form = createTestForm({
        fields: [
          { id: 'f1', type: 'textarea', label: 'Comments', required: false, order: 1 },
        ],
      })
      const submissions = [
        createTestResponse({
          answers: { f1: 'Short comment' },
        }),
      ]
      render(<SubmissionsView form={form} submissions={submissions} />)

      expect(screen.getByText('Short comment')).toBeInTheDocument()
    })
  })

  describe('field ordering', () => {
    it('should display fields in order', () => {
      const form = createTestForm({
        fields: [
          { id: 'f3', type: 'text', label: 'Field C', required: false, order: 3 },
          { id: 'f1', type: 'text', label: 'Field A', required: false, order: 1 },
          { id: 'f2', type: 'text', label: 'Field B', required: false, order: 2 },
        ],
      })
      const submissions = [
        createTestResponse({
          answers: { f1: 'A', f2: 'B', f3: 'C' },
        }),
      ]
      render(<SubmissionsView form={form} submissions={submissions} />)

      const headers = screen.getAllByRole('columnheader')
      // Date, Field A, Field B, Field C
      expect(headers[1]).toHaveTextContent('Field A')
      expect(headers[2]).toHaveTextContent('Field B')
      expect(headers[3]).toHaveTextContent('Field C')
    })
  })
})
