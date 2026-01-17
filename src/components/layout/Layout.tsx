import type { ReactNode } from 'react';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import type { Form } from '@/types';

interface LayoutProps {
  children: ReactNode;
  /** List of forms to display in sidebar */
  forms?: Form[];
  /** Currently active form ID */
  activeFormId?: string | null;
  /** Whether the sidebar is collapsed */
  isCollapsed?: boolean;
  /** Callback when a form is selected */
  onFormSelect?: (formId: string) => void;
  /** Callback to toggle sidebar collapse */
  onToggleCollapse?: () => void;
  /** Callback when "Create Form" is clicked */
  onCreateFormClick?: () => void;
}

/**
 * Main layout container component.
 * Provides the application structure with header, sidebar, and content area.
 */
export function Layout({
  children,
  forms,
  activeFormId,
  isCollapsed,
  onFormSelect,
  onToggleCollapse,
  onCreateFormClick,
}: LayoutProps) {
  return (
    <div className="flex h-screen flex-col">
      <Header onCreateFormClick={onCreateFormClick} />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          forms={forms}
          activeFormId={activeFormId}
          isCollapsed={isCollapsed}
          onFormSelect={onFormSelect}
          onToggleCollapse={onToggleCollapse}
        />
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  );
}
