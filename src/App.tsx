import { useState } from 'react';
import { Layout } from '@/components/layout/Layout';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { CreateFormDialog } from '@/components/forms/CreateFormDialog';
import { FormRenderer } from '@/components/forms/FormRenderer';
import { SubmissionsView } from '@/components/forms/SubmissionsView';
import { useForms } from '@/hooks/useForms';
import { useNavigationState } from '@/hooks/useNavigationState';
// Import storage module to initialise dev console access
import '@/lib/storage';
import type { Form, FormAnswer } from '@/types';

type ViewMode = 'form' | 'submissions';

function App() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);
  const [viewMode, setViewMode] = useState<ViewMode>('form');

  const {
    forms,
    activeFormId,
    activeForm,
    activeFormSubmissions,
    setActiveFormId,
    createForm,
    updateFormTitle,
    submitResponse,
  } = useForms();

  const { isCollapsed, toggleCollapsed } = useNavigationState();

  const handleFormCreated = (
    formData: Omit<Form, 'id' | 'createdAt' | 'updatedAt'>
  ) => {
    const newForm = createForm(formData);
    setActiveFormId(newForm.id);
    setViewMode('form');
  };

  const handleSubmit = (answers: Record<string, FormAnswer>) => {
    if (activeFormId) {
      submitResponse(activeFormId, answers);
    }
  };

  const handleUpdateTitle = (title: string) => {
    if (activeFormId) {
      updateFormTitle(activeFormId, title);
    }
  };

  // Render content based on active form and view mode
  const renderContent = () => {
    if (!activeForm) {
      return (
        <div className="mx-auto max-w-2xl">
          <Card>
            <CardHeader>
              <CardTitle>Welcome to GrowthForms</CardTitle>
              <CardDescription>
                Your custom form builder for GrowthPath Consulting
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              <p className="text-muted-foreground">
                Create beautiful, professional forms without the subscription
                costs.
              </p>
              <div>
                <Button onClick={() => setIsCreateDialogOpen(true)}>
                  Get Started
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      );
    }

    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold">{activeForm.title}</h2>
          <div className="flex gap-2">
            <Button
              variant={viewMode === 'form' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('form')}
            >
              Form
            </Button>
            <Button
              variant={viewMode === 'submissions' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setViewMode('submissions')}
            >
              Submissions ({activeFormSubmissions.length})
            </Button>
          </div>
        </div>

        {viewMode === 'form' ? (
          <FormRenderer
            form={activeForm}
            onSubmit={handleSubmit}
            onUpdateTitle={handleUpdateTitle}
          />
        ) : (
          <SubmissionsView form={activeForm} submissions={activeFormSubmissions} />
        )}
      </div>
    );
  };

  return (
    <>
      <Layout
        forms={forms}
        activeFormId={activeFormId}
        isCollapsed={isCollapsed}
        onFormSelect={setActiveFormId}
        onToggleCollapse={toggleCollapsed}
        onCreateFormClick={() => setIsCreateDialogOpen(true)}
      >
        {renderContent()}
      </Layout>

      <CreateFormDialog
        open={isCreateDialogOpen}
        onOpenChange={setIsCreateDialogOpen}
        onFormCreated={handleFormCreated}
      />
    </>
  );
}

export default App;
