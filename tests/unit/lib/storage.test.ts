/**
 * Unit tests for src/lib/storage.ts
 */
import { describe, it, expect, beforeEach } from 'vitest'
import {
  saveItem,
  getItem,
  removeItem,
  getForms,
  getFormById,
  saveForm,
  deleteForm,
  getResponses,
  saveResponse,
  deleteResponse,
  getSidebarCollapsed,
  setSidebarCollapsed,
} from '@/lib/storage'
import { STORAGE_KEYS } from '@/types'
import type { Form, FormResponse } from '@/types'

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

// Helper to create a test response
function createTestResponse(overrides: Partial<FormResponse> = {}): FormResponse {
  return {
    id: 'test-response-id',
    formId: 'test-form-id',
    answers: { 'field-1': 'answer 1' },
    submittedAt: '2026-01-17T12:00:00.000Z',
    ...overrides,
  }
}

describe('Generic Storage Functions', () => {
  describe('saveItem', () => {
    it('should save an item to localStorage', () => {
      const result = saveItem('test-key', { foo: 'bar' })
      expect(result).toBe(true)
      expect(localStorage.getItem('test-key')).toBe('{"foo":"bar"}')
    })

    it('should return true for successful save', () => {
      expect(saveItem('key', 'value')).toBe(true)
    })

    it('should save arrays', () => {
      saveItem('array-key', [1, 2, 3])
      expect(localStorage.getItem('array-key')).toBe('[1,2,3]')
    })

    it('should save booleans', () => {
      saveItem('bool-key', true)
      expect(localStorage.getItem('bool-key')).toBe('true')
    })

    it('should save numbers', () => {
      saveItem('num-key', 42)
      expect(localStorage.getItem('num-key')).toBe('42')
    })
  })

  describe('getItem', () => {
    it('should retrieve and parse stored JSON', () => {
      localStorage.setItem('test-key', '{"foo":"bar"}')
      const result = getItem('test-key', {})
      expect(result).toEqual({ foo: 'bar' })
    })

    it('should return default value when key does not exist', () => {
      const result = getItem('non-existent', 'default')
      expect(result).toBe('default')
    })

    it('should return default value for invalid JSON', () => {
      localStorage.setItem('invalid-key', 'not valid json')
      const result = getItem('invalid-key', 'default')
      expect(result).toBe('default')
    })

    it('should handle array default values', () => {
      const result = getItem<string[]>('missing', [])
      expect(result).toEqual([])
    })

    it('should handle boolean values', () => {
      localStorage.setItem('bool-key', 'true')
      expect(getItem('bool-key', false)).toBe(true)
    })
  })

  describe('removeItem', () => {
    it('should remove an item from localStorage', () => {
      localStorage.setItem('to-remove', 'value')
      const result = removeItem('to-remove')
      expect(result).toBe(true)
      expect(localStorage.getItem('to-remove')).toBeNull()
    })

    it('should return true even if key does not exist', () => {
      expect(removeItem('non-existent')).toBe(true)
    })
  })
})

describe('Form-Specific Functions', () => {
  describe('getForms', () => {
    it('should return empty array when no forms exist', () => {
      expect(getForms()).toEqual([])
    })

    it('should return stored forms', () => {
      const forms = [createTestForm()]
      localStorage.setItem(STORAGE_KEYS.FORMS, JSON.stringify(forms))
      expect(getForms()).toEqual(forms)
    })

    it('should return multiple forms', () => {
      const forms = [
        createTestForm({ id: 'form-1', title: 'Form 1' }),
        createTestForm({ id: 'form-2', title: 'Form 2' }),
      ]
      localStorage.setItem(STORAGE_KEYS.FORMS, JSON.stringify(forms))
      expect(getForms()).toHaveLength(2)
    })
  })

  describe('getFormById', () => {
    beforeEach(() => {
      const forms = [
        createTestForm({ id: 'form-1', title: 'Form 1' }),
        createTestForm({ id: 'form-2', title: 'Form 2' }),
      ]
      localStorage.setItem(STORAGE_KEYS.FORMS, JSON.stringify(forms))
    })

    it('should return form when it exists', () => {
      const form = getFormById('form-1')
      expect(form).not.toBeNull()
      expect(form?.title).toBe('Form 1')
    })

    it('should return null when form does not exist', () => {
      expect(getFormById('non-existent')).toBeNull()
    })
  })

  describe('saveForm', () => {
    it('should save a new form', () => {
      const form = createTestForm()
      const result = saveForm(form)
      expect(result).toBe(true)
      expect(getForms()).toHaveLength(1)
    })

    it('should update an existing form', () => {
      const form = createTestForm()
      saveForm(form)
      const updatedForm = { ...form, title: 'Updated Title' }
      saveForm(updatedForm)

      const forms = getForms()
      expect(forms).toHaveLength(1)
      expect(forms[0].title).toBe('Updated Title')
    })

    it('should preserve other forms when updating', () => {
      saveForm(createTestForm({ id: 'form-1' }))
      saveForm(createTestForm({ id: 'form-2' }))
      saveForm(createTestForm({ id: 'form-1', title: 'Updated' }))

      expect(getForms()).toHaveLength(2)
    })
  })

  describe('deleteForm', () => {
    it('should delete a form', () => {
      const form = createTestForm()
      saveForm(form)
      expect(getForms()).toHaveLength(1)

      const result = deleteForm(form.id)
      expect(result).toBe(true)
      expect(getForms()).toHaveLength(0)
    })

    it('should delete associated responses when deleting a form', () => {
      const form = createTestForm({ id: 'form-to-delete' })
      saveForm(form)
      saveResponse(createTestResponse({ id: 'response-1', formId: 'form-to-delete' }))
      saveResponse(createTestResponse({ id: 'response-2', formId: 'other-form' }))

      deleteForm('form-to-delete')

      expect(getResponses()).toHaveLength(1)
      expect(getResponses()[0].formId).toBe('other-form')
    })

    it('should return true even if form does not exist', () => {
      expect(deleteForm('non-existent')).toBe(true)
    })
  })
})

describe('FormResponse-Specific Functions', () => {
  describe('getResponses', () => {
    it('should return empty array when no responses exist', () => {
      expect(getResponses()).toEqual([])
    })

    it('should return all responses when no formId provided', () => {
      saveResponse(createTestResponse({ id: 'r1', formId: 'form-1' }))
      saveResponse(createTestResponse({ id: 'r2', formId: 'form-2' }))
      expect(getResponses()).toHaveLength(2)
    })

    it('should filter responses by formId', () => {
      saveResponse(createTestResponse({ id: 'r1', formId: 'form-1' }))
      saveResponse(createTestResponse({ id: 'r2', formId: 'form-2' }))
      saveResponse(createTestResponse({ id: 'r3', formId: 'form-1' }))

      const responses = getResponses('form-1')
      expect(responses).toHaveLength(2)
      expect(responses.every((r) => r.formId === 'form-1')).toBe(true)
    })
  })

  describe('saveResponse', () => {
    it('should save a new response', () => {
      const response = createTestResponse()
      const result = saveResponse(response)
      expect(result).toBe(true)
      expect(getResponses()).toHaveLength(1)
    })

    it('should append to existing responses', () => {
      saveResponse(createTestResponse({ id: 'r1' }))
      saveResponse(createTestResponse({ id: 'r2' }))
      expect(getResponses()).toHaveLength(2)
    })
  })

  describe('deleteResponse', () => {
    it('should delete a specific response', () => {
      saveResponse(createTestResponse({ id: 'r1' }))
      saveResponse(createTestResponse({ id: 'r2' }))

      const result = deleteResponse('r1')
      expect(result).toBe(true)
      expect(getResponses()).toHaveLength(1)
      expect(getResponses()[0].id).toBe('r2')
    })

    it('should return true even if response does not exist', () => {
      expect(deleteResponse('non-existent')).toBe(true)
    })
  })
})

describe('Navigation State Functions', () => {
  describe('getSidebarCollapsed', () => {
    it('should return false by default', () => {
      expect(getSidebarCollapsed()).toBe(false)
    })

    it('should return stored value when set to true', () => {
      localStorage.setItem(STORAGE_KEYS.SIDEBAR_COLLAPSED, 'true')
      expect(getSidebarCollapsed()).toBe(true)
    })
  })

  describe('setSidebarCollapsed', () => {
    it('should save collapsed state as true', () => {
      const result = setSidebarCollapsed(true)
      expect(result).toBe(true)
      expect(getSidebarCollapsed()).toBe(true)
    })

    it('should save collapsed state as false', () => {
      setSidebarCollapsed(true)
      setSidebarCollapsed(false)
      expect(getSidebarCollapsed()).toBe(false)
    })
  })
})
