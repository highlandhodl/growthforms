/**
 * NPS (Net Promoter Score) component for feedback forms.
 * Interactive 0-10 score selector with keyboard navigation.
 */
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface NPSScoreProps {
  /** Field ID */
  id: string;
  /** Field label */
  label: string;
  /** Whether the field is required */
  required?: boolean;
  /** Current score value (0-10 or undefined) */
  value?: number;
  /** Error message to display */
  error?: string;
  /** Callback when score changes */
  onChange: (value: number) => void;
}

/**
 * Interactive NPS score selector with keyboard navigation.
 */
export function NPSScore({
  id,
  label,
  required = false,
  value,
  error,
  onChange,
}: NPSScoreProps) {
  const handleKeyDown = (event: React.KeyboardEvent, scoreIndex: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onChange(scoreIndex);
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault();
      const next = Math.min(10, scoreIndex + 1);
      onChange(next);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      const prev = Math.max(0, scoreIndex - 1);
      onChange(prev);
    }
  };

  return (
    <div className="space-y-2">
      <Label className="flex items-center gap-1">
        {label}
        {required && <span className="text-destructive">*</span>}
      </Label>
      <div
        id={id}
        role="radiogroup"
        aria-label={label}
        aria-invalid={!!error}
        aria-describedby={error ? `${id}-error` : undefined}
        className="flex flex-wrap gap-1"
      >
        {Array.from({ length: 11 }, (_, i) => i).map((scoreIndex) => {
          const isSelected = value === scoreIndex;

          return (
            <button
              key={scoreIndex}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={`Score ${scoreIndex}`}
              onClick={() => onChange(scoreIndex)}
              onKeyDown={(e) => handleKeyDown(e, scoreIndex)}
              className={cn(
                'flex h-10 w-10 items-center justify-center rounded-md border text-sm font-medium transition-colors',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                isSelected
                  ? 'border-primary bg-primary text-primary-foreground'
                  : 'border-input bg-background hover:bg-accent hover:text-accent-foreground'
              )}
              tabIndex={isSelected || (value === undefined && scoreIndex === 0) ? 0 : -1}
            >
              {scoreIndex}
            </button>
          );
        })}
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Not at all likely</span>
        <span>Extremely likely</span>
      </div>
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}
