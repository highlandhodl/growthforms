/**
 * Hook for managing forms state and CRUD operations.
 */
import { useState, useCallback, useMemo } from 'react';
import { v4 as uuidv4 } from 'uuid';
import type { Form, FormResponse, FormAnswer } from '@/types';
import {
  getForms,
  saveForm,
  deleteForm as deleteFormFromStorage,
  getResponses,
  saveResponse,
} from '@/lib/storage';

interface UseFormsReturn {
  /** All forms */
  forms: Form[];
  /** Currently active form ID */
  activeFormId: string | null;
  /** Currently active form object */
  activeForm: Form | null;
  /** Submissions for the active form */
  activeFormSubmissions: FormResponse[];
  /** Set the active form by ID */
  setActiveFormId: (id: string | null) => void;
  /** Create a new form */
  createForm: (form: Omit<Form, 'id' | 'createdAt' | 'updatedAt'>) => Form;
  /** Update an existing form */
  updateForm: (form: Form) => void;
  /** Update a form's title */
  updateFormTitle: (formId: string, title: string) => void;
  /** Delete a form by ID */
  deleteFormById: (id: string) => void;
  /** Submit a response to a form */
  submitResponse: (formId: string, answers: Record<string, FormAnswer>) => void;
  /** Reload forms from storage */
  reloadForms: () => void;
}

/**
 * Manages forms state, CRUD operations, and response submission.
 */
export function useForms(): UseFormsReturn {
  const [forms, setForms] = useState<Form[]>(() => getForms());
  const [activeFormId, setActiveFormIdState] = useState<string | null>(null);
  const [submissionsVersion, setSubmissionsVersion] = useState(0);

  const activeForm = forms.find((f) => f.id === activeFormId) ?? null;

  // Derive submissions from storage, recalculated when activeFormId or submissionsVersion changes
  const activeFormSubmissions = useMemo(() => {
    if (!activeFormId) return [];
    // submissionsVersion is used to trigger recalculation after new submissions
    void submissionsVersion;
    return getResponses(activeFormId);
  }, [activeFormId, submissionsVersion]);

  const setActiveFormId = useCallback((id: string | null) => {
    setActiveFormIdState(id);
  }, []);

  const reloadForms = useCallback(() => {
    setForms(getForms());
  }, []);

  const createForm = useCallback(
    (formData: Omit<Form, 'id' | 'createdAt' | 'updatedAt'>): Form => {
      const now = new Date().toISOString();
      const newForm: Form = {
        ...formData,
        id: uuidv4(),
        createdAt: now,
        updatedAt: now,
      };
      saveForm(newForm);
      setForms((prev) => [...prev, newForm]);
      return newForm;
    },
    []
  );

  const updateForm = useCallback((form: Form) => {
    const updatedForm = {
      ...form,
      updatedAt: new Date().toISOString(),
    };
    saveForm(updatedForm);
    setForms((prev) =>
      prev.map((f) => (f.id === updatedForm.id ? updatedForm : f))
    );
  }, []);

  const updateFormTitle = useCallback(
    (formId: string, title: string) => {
      const form = forms.find((f) => f.id === formId);
      if (form) {
        updateForm({ ...form, title });
      }
    },
    [forms, updateForm]
  );

  const deleteFormById = useCallback(
    (id: string) => {
      deleteFormFromStorage(id);
      setForms((prev) => prev.filter((f) => f.id !== id));
      if (activeFormId === id) {
        setActiveFormIdState(null);
      }
    },
    [activeFormId]
  );

  const submitResponse = useCallback(
    (formId: string, answers: Record<string, FormAnswer>) => {
      const response: FormResponse = {
        id: uuidv4(),
        formId,
        answers,
        submittedAt: new Date().toISOString(),
      };
      saveResponse(response);
      // Trigger recalculation of submissions
      setSubmissionsVersion((v) => v + 1);
    },
    []
  );

  return {
    forms,
    activeFormId,
    activeForm,
    activeFormSubmissions,
    setActiveFormId,
    createForm,
    updateForm,
    updateFormTitle,
    deleteFormById,
    submitResponse,
    reloadForms,
  };
}
