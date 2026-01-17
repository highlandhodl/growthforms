/**
 * localStorage utility functions for GrowthForms.
 * Provides typed wrapper functions for Form and FormResponse persistence.
 * Based on contracts/storage-api.md specification.
 */

import type { Form, FormResponse } from '@/types';
import { STORAGE_KEYS } from '@/types';

// Track whether localStorage unavailable warning has been shown
let localStorageWarningShown = false;

/**
 * Checks if localStorage is available.
 */
function isLocalStorageAvailable(): boolean {
  try {
    const testKey = '__storage_test__';
    localStorage.setItem(testKey, testKey);
    localStorage.removeItem(testKey);
    return true;
  } catch {
    if (!localStorageWarningShown) {
      console.warn('localStorage is not available. Data will not be persisted.');
      localStorageWarningShown = true;
    }
    return false;
  }
}

// ============================================================================
// Generic Storage Functions (T016, T017)
// ============================================================================

/**
 * Saves an item to localStorage with the specified key.
 * @param key - Storage key string
 * @param data - Data to serialise and store
 * @returns true if successful, false if storage failed
 */
export function saveItem<T>(key: string, data: T): boolean {
  if (!isLocalStorageAvailable()) {
    return false;
  }

  try {
    const serialised = JSON.stringify(data);
    localStorage.setItem(key, serialised);
    return true;
  } catch (error) {
    if (error instanceof DOMException && error.name === 'QuotaExceededError') {
      console.warn(`Storage quota exceeded when saving to key: ${key}`);
    } else {
      console.warn(`Failed to save to localStorage: ${error}`);
    }
    return false;
  }
}

/**
 * Retrieves and deserialises an item from localStorage.
 * @param key - Storage key string
 * @param defaultValue - Value to return if key does not exist or data is invalid
 * @returns Parsed data of type T, or defaultValue if retrieval fails
 */
export function getItem<T>(key: string, defaultValue: T): T {
  if (!isLocalStorageAvailable()) {
    return defaultValue;
  }

  try {
    const item = localStorage.getItem(key);
    if (item === null) {
      return defaultValue;
    }
    return JSON.parse(item) as T;
  } catch (error) {
    console.warn(`Failed to parse JSON from key "${key}": ${error}`);
    return defaultValue;
  }
}

/**
 * Removes an item from localStorage.
 * @param key - Storage key to remove
 * @returns true if removal succeeded or key did not exist, false if localStorage unavailable
 */
export function removeItem(key: string): boolean {
  if (!isLocalStorageAvailable()) {
    return false;
  }

  try {
    localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

// ============================================================================
// Form-Specific Functions (T018)
// ============================================================================

/**
 * Retrieves all stored forms.
 * @returns Array of Form objects, or empty array if none exist
 */
export function getForms(): Form[] {
  return getItem<Form[]>(STORAGE_KEYS.FORMS, []);
}

/**
 * Retrieves a specific form by ID.
 * @param id - Form ID to retrieve
 * @returns Form object if found, null otherwise
 */
export function getFormById(id: string): Form | null {
  const forms = getForms();
  return forms.find((form) => form.id === id) ?? null;
}

/**
 * Saves or updates a form.
 * If form with same ID exists, replaces it. Otherwise appends to array.
 * @param form - Form object to save
 * @returns true if successful, false otherwise
 */
export function saveForm(form: Form): boolean {
  const forms = getForms();
  const existingIndex = forms.findIndex((f) => f.id === form.id);

  if (existingIndex >= 0) {
    forms[existingIndex] = form;
  } else {
    forms.push(form);
  }

  return saveItem(STORAGE_KEYS.FORMS, forms);
}

/**
 * Deletes a form and its associated responses.
 * @param id - Form ID to delete
 * @returns true if successful, false otherwise
 */
export function deleteForm(id: string): boolean {
  const forms = getForms();
  const filteredForms = forms.filter((form) => form.id !== id);

  // Also delete associated responses
  const responses = getResponses();
  const filteredResponses = responses.filter((response) => response.formId !== id);

  const formsDeleted = saveItem(STORAGE_KEYS.FORMS, filteredForms);
  const responsesDeleted = saveItem(STORAGE_KEYS.RESPONSES, filteredResponses);

  return formsDeleted && responsesDeleted;
}

// ============================================================================
// FormResponse-Specific Functions (T019)
// ============================================================================

/**
 * Retrieves all stored responses, optionally filtered by form ID.
 * @param formId - Optional form ID to filter by
 * @returns Array of FormResponse objects
 */
export function getResponses(formId?: string): FormResponse[] {
  const responses = getItem<FormResponse[]>(STORAGE_KEYS.RESPONSES, []);

  if (formId) {
    return responses.filter((response) => response.formId === formId);
  }

  return responses;
}

/**
 * Saves a new form response.
 * @param response - FormResponse object to save
 * @returns true if successful, false otherwise
 */
export function saveResponse(response: FormResponse): boolean {
  const responses = getResponses();
  responses.push(response);
  return saveItem(STORAGE_KEYS.RESPONSES, responses);
}

/**
 * Deletes a specific response.
 * @param id - Response ID to delete
 * @returns true if successful, false otherwise
 */
export function deleteResponse(id: string): boolean {
  const responses = getResponses();
  const filteredResponses = responses.filter((response) => response.id !== id);
  return saveItem(STORAGE_KEYS.RESPONSES, filteredResponses);
}

// ============================================================================
// Navigation State Functions (T012)
// ============================================================================

/**
 * Retrieves the sidebar collapsed state.
 * @returns boolean indicating if sidebar is collapsed
 */
export function getSidebarCollapsed(): boolean {
  return getItem<boolean>(STORAGE_KEYS.SIDEBAR_COLLAPSED, false);
}

/**
 * Saves the sidebar collapsed state.
 * @param collapsed - Whether the sidebar is collapsed
 * @returns true if successful, false otherwise
 */
export function setSidebarCollapsed(collapsed: boolean): boolean {
  return saveItem(STORAGE_KEYS.SIDEBAR_COLLAPSED, collapsed);
}

// ============================================================================
// Development Mode Console Access (T021)
// ============================================================================

// Expose storage functions to window in development mode for console testing
if (import.meta.env.DEV) {
  const storageApi = {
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
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (window as any).storage = storageApi;

  console.info(
    'GrowthForms storage API available in console via `window.storage`.\n' +
      'Available functions: getForms, getFormById, saveForm, deleteForm, ' +
      'getResponses, saveResponse, deleteResponse'
  );
}
