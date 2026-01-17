/**
 * Form renderer component.
 * Renders a form for user submission with validation.
 */
import { useState, useCallback } from 'react';
import { CheckCircle2, Pencil } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Input } from '@/components/ui/input';
import { TextField } from './fields/TextField';
import { TextareaField } from './fields/TextareaField';
import { StarRating } from './fields/StarRating';
import { NPSScore } from './fields/NPSScore';
import type { Form, FormField, FormAnswer } from '@/types';

interface FormRendererProps {
  /** Form to render */
  form: Form;
  /** Callback when form is submitted */
  onSubmit: (answers: Record<string, FormAnswer>) => void;
  /** Callback when form title is updated */
  onUpdateTitle?: (title: string) => void;
}

/**
 * Email validation regex pattern.
 */
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Validates a single field.
 */
function validateField(
  field: FormField,
  value: FormAnswer | undefined
): string | undefined {
  // Check required
  if (field.required) {
    if (value === undefined || value === null || value === '') {
      return 'This field is required';
    }

    // For star-rating and nps-score, check if a number was selected
    if (field.type === 'star-rating' || field.type === 'nps-score') {
      if (typeof value !== 'number') {
        return 'Please select a value';
      }
    }
  }

  // Type-specific validation
  if (value !== undefined && value !== '') {
    if (field.type === 'email' && typeof value === 'string') {
      if (!EMAIL_REGEX.test(value)) {
        return 'Please enter a valid email address';
      }
    }

    if (field.type === 'star-rating' && typeof value === 'number') {
      if (value < 1 || value > 5) {
        return 'Rating must be between 1 and 5';
      }
    }

    if (field.type === 'nps-score' && typeof value === 'number') {
      if (value < 0 || value > 10) {
        return 'Score must be between 0 and 10';
      }
    }
  }

  return undefined;
}

/**
 * Renders a form for user submission.
 */
export function FormRenderer({ form, onSubmit, onUpdateTitle }: FormRendererProps) {
  const [values, setValues] = useState<Record<string, FormAnswer>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [editedTitle, setEditedTitle] = useState(form.title);

  // Sort fields by order
  const sortedFields = [...form.fields].sort((a, b) => a.order - b.order);

  const handleValueChange = useCallback((fieldId: string, value: FormAnswer) => {
    setValues((prev) => ({ ...prev, [fieldId]: value }));
    // Clear error when user starts typing
    setErrors((prev) => {
      const { [fieldId]: _removed, ...rest } = prev;
      void _removed;
      return rest;
    });
  }, []);

  const handleBlur = useCallback(
    (field: FormField) => {
      const error = validateField(field, values[field.id]);
      if (error) {
        setErrors((prev) => ({ ...prev, [field.id]: error }));
      } else {
        setErrors((prev) => {
          const { [field.id]: _removed, ...rest } = prev;
          void _removed;
          return rest;
        });
      }
    },
    [values]
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Validate all fields
    const newErrors: Record<string, string> = {};
    for (const field of sortedFields) {
      const error = validateField(field, values[field.id]);
      if (error) {
        newErrors[field.id] = error;
      }
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Submit the form
    onSubmit(values);
    setIsSubmitted(true);
  };

  const handleTitleSave = () => {
    if (editedTitle.trim() && onUpdateTitle) {
      onUpdateTitle(editedTitle.trim());
    }
    setIsEditingTitle(false);
  };

  const handleTitleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleTitleSave();
    } else if (e.key === 'Escape') {
      setEditedTitle(form.title);
      setIsEditingTitle(false);
    }
  };

  const handleReset = () => {
    setValues({});
    setErrors({});
    setIsSubmitted(false);
  };

  // Show success message after submission
  if (isSubmitted) {
    return (
      <Card className="mx-auto max-w-2xl">
        <CardContent className="pt-6">
          <Alert>
            <CheckCircle2 className="h-4 w-4" />
            <AlertTitle>Thank you!</AlertTitle>
            <AlertDescription>
              Your response has been submitted successfully.
            </AlertDescription>
          </Alert>
          <Button onClick={handleReset} variant="outline" className="mt-4">
            Submit another response
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="mx-auto max-w-2xl">
      <CardHeader>
        {isEditingTitle && onUpdateTitle ? (
          <div className="flex items-center gap-2">
            <Input
              value={editedTitle}
              onChange={(e) => setEditedTitle(e.target.value)}
              onBlur={handleTitleSave}
              onKeyDown={handleTitleKeyDown}
              className="text-2xl font-semibold"
              autoFocus
            />
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <CardTitle>{form.title}</CardTitle>
            {onUpdateTitle && (
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setIsEditingTitle(true)}
                className="h-8 w-8"
                aria-label="Edit form title"
              >
                <Pencil className="h-4 w-4" />
              </Button>
            )}
          </div>
        )}
        {form.description && <CardDescription>{form.description}</CardDescription>}
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {sortedFields.map((field) => renderField(field, values, errors, handleValueChange, handleBlur))}
          <Button type="submit" className="w-full">
            Submit
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

/**
 * Renders a single form field.
 */
function renderField(
  field: FormField,
  values: Record<string, FormAnswer>,
  errors: Record<string, string>,
  onChange: (fieldId: string, value: FormAnswer) => void,
  onBlur: (field: FormField) => void
) {
  const value = values[field.id];
  const error = errors[field.id];

  switch (field.type) {
    case 'text':
    case 'email':
    case 'tel':
      return (
        <TextField
          key={field.id}
          id={field.id}
          label={field.label}
          type={field.type}
          placeholder={field.placeholder}
          required={field.required}
          value={(value as string) ?? ''}
          error={error}
          onChange={(v) => onChange(field.id, v)}
          onBlur={() => onBlur(field)}
        />
      );

    case 'textarea':
      return (
        <TextareaField
          key={field.id}
          id={field.id}
          label={field.label}
          placeholder={field.placeholder}
          required={field.required}
          value={(value as string) ?? ''}
          error={error}
          onChange={(v) => onChange(field.id, v)}
          onBlur={() => onBlur(field)}
        />
      );

    case 'star-rating':
      return (
        <StarRating
          key={field.id}
          id={field.id}
          label={field.label}
          required={field.required}
          value={value as number | undefined}
          error={error}
          onChange={(v) => onChange(field.id, v)}
        />
      );

    case 'nps-score':
      return (
        <NPSScore
          key={field.id}
          id={field.id}
          label={field.label}
          required={field.required}
          value={value as number | undefined}
          error={error}
          onChange={(v) => onChange(field.id, v)}
        />
      );

    default:
      return null;
  }
}
