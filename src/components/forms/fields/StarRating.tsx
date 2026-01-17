/**
 * Star rating component for feedback forms.
 * Interactive 1-5 star rating with keyboard navigation and hover preview.
 */
import { useState } from 'react';
import { Star } from 'lucide-react';
import { Label } from '@/components/ui/label';
import { cn } from '@/lib/utils';

interface StarRatingProps {
  /** Field ID */
  id: string;
  /** Field label */
  label: string;
  /** Whether the field is required */
  required?: boolean;
  /** Current rating value (1-5 or undefined) */
  value?: number;
  /** Error message to display */
  error?: string;
  /** Callback when rating changes */
  onChange: (value: number) => void;
}

/**
 * Interactive star rating component with hover preview and keyboard navigation.
 */
export function StarRating({
  id,
  label,
  required = false,
  value,
  error,
  onChange,
}: StarRatingProps) {
  const [hoverRating, setHoverRating] = useState<number | null>(null);

  // Display rating: hover takes precedence over selected
  const displayRating = hoverRating ?? value ?? 0;

  const handleKeyDown = (event: React.KeyboardEvent, starIndex: number) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onChange(starIndex);
    } else if (event.key === 'ArrowRight' || event.key === 'ArrowUp') {
      event.preventDefault();
      const next = Math.min(5, starIndex + 1);
      onChange(next);
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') {
      event.preventDefault();
      const prev = Math.max(1, starIndex - 1);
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
        className="flex gap-1"
        onMouseLeave={() => setHoverRating(null)}
      >
        {[1, 2, 3, 4, 5].map((starIndex) => {
          const isFilled = starIndex <= displayRating;
          const isSelected = value === starIndex;

          return (
            <button
              key={starIndex}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={`${starIndex} star${starIndex > 1 ? 's' : ''}`}
              onClick={() => onChange(starIndex)}
              onMouseEnter={() => setHoverRating(starIndex)}
              onKeyDown={(e) => handleKeyDown(e, starIndex)}
              className={cn(
                'rounded p-1 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
                'hover:bg-accent'
              )}
              tabIndex={isSelected || (!value && starIndex === 1) ? 0 : -1}
            >
              <Star
                className={cn(
                  'h-8 w-8 transition-colors',
                  isFilled
                    ? 'fill-yellow-400 text-yellow-400'
                    : 'text-muted-foreground'
                )}
              />
            </button>
          );
        })}
      </div>
      {error && (
        <p id={`${id}-error`} className="text-sm text-destructive">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * Read-only star display for submissions view.
 */
interface StarDisplayProps {
  /** Rating value to display (1-5) */
  value: number;
}

export function StarDisplay({ value }: StarDisplayProps) {
  return (
    <div className="flex gap-0.5" aria-label={`${value} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((starIndex) => (
        <Star
          key={starIndex}
          className={cn(
            'h-4 w-4',
            starIndex <= value
              ? 'fill-yellow-400 text-yellow-400'
              : 'text-muted-foreground'
          )}
        />
      ))}
    </div>
  );
}
