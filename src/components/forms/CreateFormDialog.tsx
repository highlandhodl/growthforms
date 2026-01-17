/**
 * Dialog for creating new forms from templates.
 */
import { useEffect } from 'react';
import { User, Star } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import {
  getTemplateDefinitions,
  createFormFromTemplate,
  type TemplateDefinition,
} from '@/lib/form-templates';
import type { Form } from '@/types';

interface CreateFormDialogProps {
  /** Whether the dialog is open */
  open: boolean;
  /** Callback to close the dialog */
  onOpenChange: (open: boolean) => void;
  /** Callback when a form is created */
  onFormCreated: (form: Omit<Form, 'id' | 'createdAt' | 'updatedAt'>) => void;
}

/**
 * Icon mapping for templates.
 */
const ICON_MAP: Record<string, LucideIcon> = {
  User: User,
  Star: Star,
};

/**
 * Template card component for selection.
 */
function TemplateCard({
  template,
  onSelect,
}: {
  template: TemplateDefinition;
  onSelect: () => void;
}) {
  const IconComponent = ICON_MAP[template.icon] ?? User;

  return (
    <Card
      className="cursor-pointer transition-colors hover:bg-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
      onClick={onSelect}
      tabIndex={0}
      role="button"
      aria-label={`Create ${template.name} form`}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect();
        }
      }}
    >
      <CardHeader>
        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
          <IconComponent className="h-5 w-5 text-primary" />
        </div>
        <CardTitle className="text-lg">{template.name}</CardTitle>
        <CardDescription>{template.description}</CardDescription>
      </CardHeader>
    </Card>
  );
}

/**
 * Dialog for selecting a form template and creating a new form.
 */
export function CreateFormDialog({
  open,
  onOpenChange,
  onFormCreated,
}: CreateFormDialogProps) {
  const templates = getTemplateDefinitions();

  // Focus first template card when dialog opens
  useEffect(() => {
    if (open) {
      const timeoutId = setTimeout(() => {
        const firstCard = document.querySelector(
          '[role="button"][aria-label^="Create"]'
        ) as HTMLElement;
        firstCard?.focus();
      }, 100);
      return () => clearTimeout(timeoutId);
    }
  }, [open]);

  const handleTemplateSelect = (template: TemplateDefinition) => {
    const formData = createFormFromTemplate(template);
    onFormCreated(formData);
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>Create New Form</DialogTitle>
          <DialogDescription>
            Choose a template to get started with your new form.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          {templates.map((template) => (
            <TemplateCard
              key={template.id}
              template={template}
              onSelect={() => handleTemplateSelect(template)}
            />
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
