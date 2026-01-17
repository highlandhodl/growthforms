/**
 * Unit tests for src/lib/form-templates.ts
 */
import { describe, it, expect } from 'vitest'
import {
  getTemplateDefinitions,
  createFormFromTemplate,
  CUSTOMER_DETAILS_TEMPLATE,
  FEEDBACK_TEMPLATE,
} from '@/lib/form-templates'

describe('Template Definitions', () => {
  describe('CUSTOMER_DETAILS_TEMPLATE', () => {
    it('should have correct id', () => {
      expect(CUSTOMER_DETAILS_TEMPLATE.id).toBe('customer-details')
    })

    it('should have name and description', () => {
      expect(CUSTOMER_DETAILS_TEMPLATE.name).toBe('Customer Details')
      expect(CUSTOMER_DETAILS_TEMPLATE.description).toBeTruthy()
    })

    it('should have an icon', () => {
      expect(CUSTOMER_DETAILS_TEMPLATE.icon).toBe('User')
    })

    it('should have default title and description', () => {
      expect(CUSTOMER_DETAILS_TEMPLATE.defaultTitle).toBe('Customer Details')
      expect(CUSTOMER_DETAILS_TEMPLATE.defaultDescription).toBeTruthy()
    })

    it('should have fields with required properties', () => {
      CUSTOMER_DETAILS_TEMPLATE.fields.forEach((field) => {
        expect(field).toHaveProperty('type')
        expect(field).toHaveProperty('label')
        expect(field).toHaveProperty('required')
        expect(field).toHaveProperty('order')
      })
    })

    it('should have Full Name as required field', () => {
      const nameField = CUSTOMER_DETAILS_TEMPLATE.fields.find(
        (f) => f.label === 'Full Name'
      )
      expect(nameField).toBeDefined()
      expect(nameField?.required).toBe(true)
      expect(nameField?.type).toBe('text')
    })

    it('should have Email Address as required field', () => {
      const emailField = CUSTOMER_DETAILS_TEMPLATE.fields.find(
        (f) => f.label === 'Email Address'
      )
      expect(emailField).toBeDefined()
      expect(emailField?.required).toBe(true)
      expect(emailField?.type).toBe('email')
    })
  })

  describe('FEEDBACK_TEMPLATE', () => {
    it('should have correct id', () => {
      expect(FEEDBACK_TEMPLATE.id).toBe('feedback')
    })

    it('should have name and description', () => {
      expect(FEEDBACK_TEMPLATE.name).toBe('Feedback')
      expect(FEEDBACK_TEMPLATE.description).toBeTruthy()
    })

    it('should have an icon', () => {
      expect(FEEDBACK_TEMPLATE.icon).toBe('Star')
    })

    it('should have a star-rating field', () => {
      const ratingField = FEEDBACK_TEMPLATE.fields.find(
        (f) => f.type === 'star-rating'
      )
      expect(ratingField).toBeDefined()
      expect(ratingField?.required).toBe(true)
    })

    it('should have an NPS score field', () => {
      const npsField = FEEDBACK_TEMPLATE.fields.find(
        (f) => f.type === 'nps-score'
      )
      expect(npsField).toBeDefined()
      expect(npsField?.required).toBe(true)
    })

    it('should have a textarea for comments', () => {
      const textareaField = FEEDBACK_TEMPLATE.fields.find(
        (f) => f.type === 'textarea'
      )
      expect(textareaField).toBeDefined()
      expect(textareaField?.required).toBe(false)
    })
  })
})

describe('getTemplateDefinitions', () => {
  it('should return an array of templates', () => {
    const templates = getTemplateDefinitions()
    expect(Array.isArray(templates)).toBe(true)
  })

  it('should include customer-details template', () => {
    const templates = getTemplateDefinitions()
    const customerDetails = templates.find((t) => t.id === 'customer-details')
    expect(customerDetails).toBeDefined()
  })

  it('should include feedback template', () => {
    const templates = getTemplateDefinitions()
    const feedback = templates.find((t) => t.id === 'feedback')
    expect(feedback).toBeDefined()
  })

  it('should return exactly 2 templates', () => {
    expect(getTemplateDefinitions()).toHaveLength(2)
  })
})

describe('createFormFromTemplate', () => {
  it('should create a form with template fields', () => {
    const form = createFormFromTemplate(CUSTOMER_DETAILS_TEMPLATE)
    expect(form.fields).toHaveLength(CUSTOMER_DETAILS_TEMPLATE.fields.length)
  })

  it('should use template default title', () => {
    const form = createFormFromTemplate(CUSTOMER_DETAILS_TEMPLATE)
    expect(form.title).toBe(CUSTOMER_DETAILS_TEMPLATE.defaultTitle)
  })

  it('should use template default description', () => {
    const form = createFormFromTemplate(CUSTOMER_DETAILS_TEMPLATE)
    expect(form.description).toBe(CUSTOMER_DETAILS_TEMPLATE.defaultDescription)
  })

  it('should set template property', () => {
    const form = createFormFromTemplate(CUSTOMER_DETAILS_TEMPLATE)
    expect(form.template).toBe('customer-details')
  })

  it('should set status to draft', () => {
    const form = createFormFromTemplate(CUSTOMER_DETAILS_TEMPLATE)
    expect(form.status).toBe('draft')
  })

  it('should generate unique IDs for each field', () => {
    const form = createFormFromTemplate(CUSTOMER_DETAILS_TEMPLATE)
    const fieldIds = form.fields.map((f) => f.id)
    const uniqueIds = new Set(fieldIds)
    expect(uniqueIds.size).toBe(fieldIds.length)
  })

  it('should generate valid UUID for field IDs', () => {
    const form = createFormFromTemplate(CUSTOMER_DETAILS_TEMPLATE)
    const uuidRegex =
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    form.fields.forEach((field) => {
      expect(field.id).toMatch(uuidRegex)
    })
  })

  it('should preserve field properties from template', () => {
    const form = createFormFromTemplate(CUSTOMER_DETAILS_TEMPLATE)
    const nameField = form.fields.find((f) => f.label === 'Full Name')
    expect(nameField).toBeDefined()
    expect(nameField?.type).toBe('text')
    expect(nameField?.required).toBe(true)
    expect(nameField?.placeholder).toBe('Enter your full name')
  })

  it('should create different field IDs on each call', () => {
    const form1 = createFormFromTemplate(CUSTOMER_DETAILS_TEMPLATE)
    const form2 = createFormFromTemplate(CUSTOMER_DETAILS_TEMPLATE)

    const form1Ids = form1.fields.map((f) => f.id)
    const form2Ids = form2.fields.map((f) => f.id)

    form1Ids.forEach((id, index) => {
      expect(id).not.toBe(form2Ids[index])
    })
  })
})
