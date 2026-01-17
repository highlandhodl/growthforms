/**
 * Form list item component for sidebar navigation.
 * Displays form title with truncation and active state indication.
 */
import { cn } from '@/lib/utils';
import type { Form } from '@/types';

interface FormListItemProps {
  /** Form to display */
  form: Form;
  /** Whether this form is currently active */
  isActive?: boolean;
  /** Whether the sidebar is collapsed */
  isCollapsed?: boolean;
  /** Callback when form is selected */
  onSelect?: (formId: string) => void;
}

/**
 * Renders a single form item in the sidebar navigation.
 */
export function FormListItem({
  form,
  isActive = false,
  isCollapsed = false,
  onSelect,
}: FormListItemProps) {
  const handleClick = () => {
    onSelect?.(form.id);
  };

  const handleKeyDown = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelect?.(form.id);
    }
  };

  // Get first letter for collapsed mode
  const initial = form.title.charAt(0).toUpperCase();

  return (
    <button
      type="button"
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      className={cn(
        'flex w-full items-center rounded-md px-3 py-2 text-left text-sm transition-colors',
        'hover:bg-accent hover:text-accent-foreground',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
        isActive && 'bg-accent text-accent-foreground font-medium'
      )}
      aria-current={isActive ? 'page' : undefined}
      title={isCollapsed ? form.title : undefined}
    >
      {isCollapsed ? (
        <span className="flex h-6 w-6 items-center justify-center rounded-md bg-muted text-xs font-medium">
          {initial}
        </span>
      ) : (
        <span className="truncate">{form.title}</span>
      )}
    </button>
  );
}
