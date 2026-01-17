/**
 * Core type definitions for GrowthForms application
 * Based on data-model.md specification
 */

/**
 * Available form templates
 */
export type FormTemplate = 'customer-details' | 'feedback';

/**
 * Field types supported by the form builder
 */
export type FormFieldType =
  | 'text'
  | 'textarea'
  | 'email'
  | 'tel'
  | 'number'
  | 'select'
  | 'radio'
  | 'checkbox'
  | 'star-rating'
  | 'nps-score';

/**
 * Represents a form definition created by the form builder.
 */
export interface Form {
  /** Unique identifier (UUID v4) */
  id: string;

  /** Form title displayed to respondents */
  title: string;

  /** Optional description shown at the start of the form */
  description?: string;

  /** Template type if created from template */
  template?: FormTemplate;

  /** Ordered list of form fields */
  fields: FormField[];

  /** ISO 8601 timestamp of creation */
  createdAt: string;

  /** ISO 8601 timestamp of last modification */
  updatedAt: string;

  /** Form status */
  status: 'draft' | 'published' | 'archived';
}

/**
 * Represents a single field within a form.
 */
export interface FormField {
  /** Unique identifier within the form (UUID v4) */
  id: string;

  /** Field type determining input control */
  type: FormFieldType;

  /** Label displayed above the field */
  label: string;

  /** Placeholder text for input fields */
  placeholder?: string;

  /** Whether the field must be completed */
  required: boolean;

  /** Options for select, radio, and checkbox types */
  options?: string[];

  /** Display order within the form */
  order: number;
}

/**
 * Represents a submitted response to a form.
 */
export interface FormResponse {
  /** Unique identifier (UUID v4) */
  id: string;

  /** Reference to the parent form */
  formId: string;

  /** Map of field IDs to answer values */
  answers: Record<string, FormAnswer>;

  /** ISO 8601 timestamp of submission */
  submittedAt: string;
}

/**
 * Represents the answer to a single form field.
 * Type depends on field type:
 * - text, textarea, email, tel, select, radio: string
 * - number, star-rating, nps-score: number
 * - checkbox: string[]
 */
export type FormAnswer = string | number | boolean | string[];

/**
 * Storage keys for localStorage persistence.
 */
export const STORAGE_KEYS = {
  FORMS: 'growthforms:forms',
  RESPONSES: 'growthforms:responses',
  SIDEBAR_COLLAPSED: 'growthforms:sidebar-collapsed',
} as const;
