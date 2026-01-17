/**
 * Form template definitions for creating pre-configured forms.
 */
import { v4 as uuidv4 } from 'uuid';
import type { Form, FormField, FormTemplate } from '@/types';

/**
 * Template definition with metadata and field configuration.
 */
export interface TemplateDefinition {
  /** Template identifier */
  id: FormTemplate;
  /** Display name for the template */
  name: string;
  /** Description shown in template selection */
  description: string;
  /** Icon name from Lucide */
  icon: string;
  /** Default form title */
  defaultTitle: string;
  /** Default form description */
  defaultDescription: string;
  /** Pre-configured fields */
  fields: Omit<FormField, 'id'>[];
}

/**
 * Customer Details template for lead capture.
 */
export const CUSTOMER_DETAILS_TEMPLATE: TemplateDefinition = {
  id: 'customer-details',
  name: 'Customer Details',
  description: 'Capture contact information from potential customers',
  icon: 'User',
  defaultTitle: 'Customer Details',
  defaultDescription: 'Please provide your contact information.',
  fields: [
    {
      type: 'text',
      label: 'Full Name',
      placeholder: 'Enter your full name',
      required: true,
      order: 1,
    },
    {
      type: 'email',
      label: 'Email Address',
      placeholder: 'you@example.com',
      required: true,
      order: 2,
    },
    {
      type: 'tel',
      label: 'Phone Number',
      placeholder: '+44 7xxx xxxxxx',
      required: false,
      order: 3,
    },
    {
      type: 'text',
      label: 'Company Name',
      placeholder: 'Your company',
      required: false,
      order: 4,
    },
  ],
};

/**
 * Feedback template for customer satisfaction surveys.
 */
export const FEEDBACK_TEMPLATE: TemplateDefinition = {
  id: 'feedback',
  name: 'Feedback',
  description: 'Collect customer satisfaction ratings and comments',
  icon: 'Star',
  defaultTitle: 'Feedback',
  defaultDescription:
    'We value your feedback. Please share your experience with us.',
  fields: [
    {
      type: 'star-rating',
      label: 'How would you rate your experience?',
      required: true,
      order: 1,
    },
    {
      type: 'nps-score',
      label: 'How likely are you to recommend us?',
      required: true,
      order: 2,
    },
    {
      type: 'textarea',
      label: 'Any additional comments?',
      placeholder: 'Share your thoughts...',
      required: false,
      order: 3,
    },
  ],
};

/**
 * Returns all available template definitions.
 *
 * @returns Array of all template definitions
 *
 * @example
 * const templates = getTemplateDefinitions();
 * // [{ id: 'customer-details', ... }, { id: 'feedback', ... }]
 */
export function getTemplateDefinitions(): TemplateDefinition[] {
  return [CUSTOMER_DETAILS_TEMPLATE, FEEDBACK_TEMPLATE];
}

/**
 * Creates a new form from a template definition.
 * Generates unique IDs for each field using UUID v4.
 *
 * @param template - Template definition to use
 * @returns Partial form object (missing id, createdAt, updatedAt)
 *
 * @example
 * const formData = createFormFromTemplate(FEEDBACK_TEMPLATE);
 * // { title: 'Feedback', fields: [...], status: 'draft', ... }
 */
export function createFormFromTemplate(
  template: TemplateDefinition
): Omit<Form, 'id' | 'createdAt' | 'updatedAt'> {
  const fields: FormField[] = template.fields.map((field) => ({
    ...field,
    id: uuidv4(),
  }));

  return {
    title: template.defaultTitle,
    description: template.defaultDescription,
    template: template.id,
    fields,
    status: 'draft',
  };
}
