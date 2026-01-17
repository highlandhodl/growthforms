/**
 * Unit tests for src/hooks/useForms.ts
 */
import { describe, it, expect } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useForms } from '@/hooks/useForms'
import { saveForm, saveResponse, getForms, getResponses } from '@/lib/storage'
import type { Form } from '@/types'

// Helper to create a test form
function createTestForm(overrides: Partial<Form> = {}): Form {
  return {
    id: 'test-form-id',
    title: 'Test Form',
    description: 'A test form',
    fields: [],
    createdAt: '2026-01-17T12:00:00.000Z',
    updatedAt: '2026-01-17T12:00:00.000Z',
    status: 'draft',
    ...overrides,
  }
}

describe('useForms', () => {
  describe('initial state', () => {
    it('should start with empty forms array', () => {
      const { result } = renderHook(() => useForms())
      expect(result.current.forms).toEqual([])
    })

    it('should start with null activeFormId', () => {
      const { result } = renderHook(() => useForms())
      expect(result.current.activeFormId).toBeNull()
    })

    it('should start with null activeForm', () => {
      const { result } = renderHook(() => useForms())
      expect(result.current.activeForm).toBeNull()
    })

    it('should start with empty activeFormSubmissions', () => {
      const { result } = renderHook(() => useForms())
      expect(result.current.activeFormSubmissions).toEqual([])
    })

    it('should load existing forms from storage', () => {
      const existingForm = createTestForm()
      saveForm(existingForm)

      const { result } = renderHook(() => useForms())
      expect(result.current.forms).toHaveLength(1)
      expect(result.current.forms[0].id).toBe('test-form-id')
    })
  })

  describe('setActiveFormId', () => {
    it('should set active form ID', () => {
      const form = createTestForm()
      saveForm(form)

      const { result } = renderHook(() => useForms())

      act(() => {
        result.current.setActiveFormId('test-form-id')
      })

      expect(result.current.activeFormId).toBe('test-form-id')
    })

    it('should set activeForm when valid ID is set', () => {
      const form = createTestForm()
      saveForm(form)

      const { result } = renderHook(() => useForms())

      act(() => {
        result.current.setActiveFormId('test-form-id')
      })

      expect(result.current.activeForm).not.toBeNull()
      expect(result.current.activeForm?.title).toBe('Test Form')
    })

    it('should set activeForm to null when clearing', () => {
      const form = createTestForm()
      saveForm(form)

      const { result } = renderHook(() => useForms())

      act(() => {
        result.current.setActiveFormId('test-form-id')
      })

      act(() => {
        result.current.setActiveFormId(null)
      })

      expect(result.current.activeFormId).toBeNull()
      expect(result.current.activeForm).toBeNull()
    })
  })

  describe('createForm', () => {
    it('should create a new form', () => {
      const { result } = renderHook(() => useForms())

      act(() => {
        result.current.createForm({
          title: 'New Form',
          description: 'New form description',
          fields: [],
          status: 'draft',
        })
      })

      expect(result.current.forms).toHaveLength(1)
      expect(result.current.forms[0].title).toBe('New Form')
    })

    it('should return the created form with generated ID', () => {
      const { result } = renderHook(() => useForms())

      let createdForm: Form
      act(() => {
        createdForm = result.current.createForm({
          title: 'New Form',
          fields: [],
          status: 'draft',
        })
      })

      expect(createdForm!.id).toBeDefined()
      expect(createdForm!.createdAt).toBeDefined()
      expect(createdForm!.updatedAt).toBeDefined()
    })

    it('should persist form to storage', () => {
      const { result } = renderHook(() => useForms())

      act(() => {
        result.current.createForm({
          title: 'Persisted Form',
          fields: [],
          status: 'draft',
        })
      })

      const storedForms = getForms()
      expect(storedForms).toHaveLength(1)
      expect(storedForms[0].title).toBe('Persisted Form')
    })
  })

  describe('updateForm', () => {
    it('should update an existing form', () => {
      const form = createTestForm()
      saveForm(form)

      const { result } = renderHook(() => useForms())

      act(() => {
        result.current.updateForm({
          ...form,
          title: 'Updated Title',
        })
      })

      expect(result.current.forms[0].title).toBe('Updated Title')
    })

    it('should update the updatedAt timestamp', () => {
      const form = createTestForm()
      saveForm(form)

      const { result } = renderHook(() => useForms())
      const originalUpdatedAt = result.current.forms[0].updatedAt

      // Wait a bit to ensure different timestamp
      act(() => {
        result.current.updateForm({
          ...form,
          title: 'Updated',
        })
      })

      expect(result.current.forms[0].updatedAt).not.toBe(originalUpdatedAt)
    })

    it('should persist updates to storage', () => {
      const form = createTestForm()
      saveForm(form)

      const { result } = renderHook(() => useForms())

      act(() => {
        result.current.updateForm({
          ...form,
          title: 'Persisted Update',
        })
      })

      const storedForms = getForms()
      expect(storedForms[0].title).toBe('Persisted Update')
    })
  })

  describe('updateFormTitle', () => {
    it('should update form title', () => {
      const form = createTestForm()
      saveForm(form)

      const { result } = renderHook(() => useForms())

      act(() => {
        result.current.updateFormTitle('test-form-id', 'New Title')
      })

      expect(result.current.forms[0].title).toBe('New Title')
    })

    it('should do nothing for non-existent form', () => {
      const form = createTestForm()
      saveForm(form)

      const { result } = renderHook(() => useForms())

      act(() => {
        result.current.updateFormTitle('non-existent', 'New Title')
      })

      expect(result.current.forms[0].title).toBe('Test Form')
    })
  })

  describe('deleteFormById', () => {
    it('should delete a form', () => {
      const form = createTestForm()
      saveForm(form)

      const { result } = renderHook(() => useForms())
      expect(result.current.forms).toHaveLength(1)

      act(() => {
        result.current.deleteFormById('test-form-id')
      })

      expect(result.current.forms).toHaveLength(0)
    })

    it('should clear activeFormId if deleted form was active', () => {
      const form = createTestForm()
      saveForm(form)

      const { result } = renderHook(() => useForms())

      act(() => {
        result.current.setActiveFormId('test-form-id')
      })

      act(() => {
        result.current.deleteFormById('test-form-id')
      })

      expect(result.current.activeFormId).toBeNull()
    })

    it('should not affect activeFormId if different form deleted', () => {
      saveForm(createTestForm({ id: 'form-1' }))
      saveForm(createTestForm({ id: 'form-2' }))

      const { result } = renderHook(() => useForms())

      act(() => {
        result.current.setActiveFormId('form-1')
      })

      act(() => {
        result.current.deleteFormById('form-2')
      })

      expect(result.current.activeFormId).toBe('form-1')
    })
  })

  describe('submitResponse', () => {
    it('should submit a response', () => {
      const form = createTestForm()
      saveForm(form)

      const { result } = renderHook(() => useForms())

      act(() => {
        result.current.setActiveFormId('test-form-id')
      })

      act(() => {
        result.current.submitResponse('test-form-id', { field1: 'answer' })
      })

      const responses = getResponses('test-form-id')
      expect(responses).toHaveLength(1)
    })

    it('should update activeFormSubmissions', () => {
      const form = createTestForm()
      saveForm(form)

      const { result } = renderHook(() => useForms())

      act(() => {
        result.current.setActiveFormId('test-form-id')
      })

      act(() => {
        result.current.submitResponse('test-form-id', { field1: 'answer' })
      })

      expect(result.current.activeFormSubmissions).toHaveLength(1)
    })
  })

  describe('reloadForms', () => {
    it('should reload forms from storage', () => {
      const { result } = renderHook(() => useForms())
      expect(result.current.forms).toHaveLength(0)

      // Add form directly to storage
      saveForm(createTestForm())

      act(() => {
        result.current.reloadForms()
      })

      expect(result.current.forms).toHaveLength(1)
    })
  })

  describe('activeFormSubmissions', () => {
    it('should return empty array when no active form', () => {
      const { result } = renderHook(() => useForms())
      expect(result.current.activeFormSubmissions).toEqual([])
    })

    it('should return submissions for active form only', () => {
      saveForm(createTestForm({ id: 'form-1' }))
      saveForm(createTestForm({ id: 'form-2' }))
      saveResponse({
        id: 'r1',
        formId: 'form-1',
        answers: {},
        submittedAt: new Date().toISOString(),
      })
      saveResponse({
        id: 'r2',
        formId: 'form-2',
        answers: {},
        submittedAt: new Date().toISOString(),
      })

      const { result } = renderHook(() => useForms())

      act(() => {
        result.current.setActiveFormId('form-1')
      })

      expect(result.current.activeFormSubmissions).toHaveLength(1)
      expect(result.current.activeFormSubmissions[0].id).toBe('r1')
    })
  })
})
