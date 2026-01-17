/**
 * Application header component.
 * Displays the application title and action buttons.
 */
import { Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeaderProps {
  /** Callback when "Create Form" is clicked */
  onCreateFormClick?: () => void;
}

export function Header({ onCreateFormClick }: HeaderProps) {
  return (
    <header className="flex h-14 items-center border-b border-border bg-background px-6">
      <h1 className="text-lg font-semibold">GrowthForms</h1>
      <div className="ml-auto flex items-center gap-2">
        <Button onClick={onCreateFormClick} size="sm">
          <Plus className="mr-2 h-4 w-4" />
          Create Form
        </Button>
      </div>
    </header>
  );
}
