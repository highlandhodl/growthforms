/**
 * Textarea field component for form rendering.
 */
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface TextareaFieldProps {
  /** Field ID */
  id: string;
  /** Field label */
  label: string;
  /** Placeholder text */
  placeholder?: string;
  /** Whether the field is required */
  required?: boolean;
  /** Current value */
  value: string;
  /** Error message to display */
  error?: string;
  /** Callback when value changes */
  onChange: (value: string) => void;
  /** Callback when field loses focus */
  onBlur?: () => void;
}

/**
 * Renders a textarea field with label and error display.
 */
export function TextareaField({
  id,
  label,
  placeholder,
  required = false,
  value,
  error,
  onChange,
  onBlur,
}: TextareaFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="flex items-center gap-1">
        {label}
        {required && <span className="text-destructive">*</span>}
      </Label>
      <Textarea
        id={id}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={cn(error && 'border-destructive focus-visible:ring-destructive')}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        rows={4}
      />
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
