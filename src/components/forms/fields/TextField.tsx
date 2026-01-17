/**
 * Text field component for form rendering.
 * Supports text, email, and tel input types.
 */
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface TextFieldProps {
  /** Field ID */
  id: string;
  /** Field label */
  label: string;
  /** Input type (text, email, tel) */
  type?: 'text' | 'email' | 'tel';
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
 * Renders a text input field with label and error display.
 */
export function TextField({
  id,
  label,
  type = 'text',
  placeholder,
  required = false,
  value,
  error,
  onChange,
  onBlur,
}: TextFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id} className="flex items-center gap-1">
        {label}
        {required && <span className="text-destructive">*</span>}
      </Label>
      <Input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={cn(error && 'border-destructive focus-visible:ring-destructive')}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
      />
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
