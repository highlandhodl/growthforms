/**
 * Navigation sidebar component.
 * Displays form list with active state and collapse functionality.
 */
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Button } from '@/components/ui/button';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { FormListItem } from '@/components/navigation/FormListItem';
import type { Form } from '@/types';

interface SidebarProps {
  /** List of forms to display */
  forms?: Form[];
  /** Currently active form ID */
  activeFormId?: string | null;
  /** Whether the sidebar is collapsed */
  isCollapsed?: boolean;
  /** Callback when a form is selected */
  onFormSelect?: (formId: string) => void;
  /** Callback to toggle collapse state */
  onToggleCollapse?: () => void;
}

/**
 * Sidebar navigation displaying all forms with selection and collapse support.
 */
export function Sidebar({
  forms = [],
  activeFormId,
  isCollapsed = false,
  onFormSelect,
  onToggleCollapse,
}: SidebarProps) {
  return (
    <TooltipProvider>
      <aside
        className={cn(
          'flex flex-col border-r border-border bg-sidebar transition-all duration-200',
          isCollapsed ? 'w-[60px]' : 'w-[250px]'
        )}
        role="navigation"
        aria-label="Form navigation"
      >
        <div className="flex flex-1 flex-col">
          <div className="flex items-center justify-end border-b border-border p-2">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onToggleCollapse}
                  className="h-8 w-8"
                  aria-label={isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
                >
                  {isCollapsed ? (
                    <ChevronRight className="h-4 w-4" />
                  ) : (
                    <ChevronLeft className="h-4 w-4" />
                  )}
                </Button>
              </TooltipTrigger>
              <TooltipContent side="right">
                {isCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
              </TooltipContent>
            </Tooltip>
          </div>
          <ScrollArea className="flex-1 p-2">
            <nav className="flex flex-col gap-1">
              {forms.length === 0 ? (
                <p className="px-3 py-2 text-sm text-muted-foreground">
                  {isCollapsed
                    ? ''
                    : 'No forms yet. Create your first form to get started.'}
                </p>
              ) : (
                forms.map((form) => (
                  <Tooltip key={form.id}>
                    <TooltipTrigger asChild>
                      <div>
                        <FormListItem
                          form={form}
                          isActive={form.id === activeFormId}
                          isCollapsed={isCollapsed}
                          onSelect={onFormSelect}
                        />
                      </div>
                    </TooltipTrigger>
                    {isCollapsed && (
                      <TooltipContent side="right">{form.title}</TooltipContent>
                    )}
                  </Tooltip>
                ))
              )}
            </nav>
          </ScrollArea>
        </div>
      </aside>
    </TooltipProvider>
  );
}
