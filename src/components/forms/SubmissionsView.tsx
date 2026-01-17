/**
 * Submissions view component.
 * Displays form submissions in a table format.
 */
import { useState } from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { StarDisplay } from './fields/StarRating';
import { getNPSCategory, getNPSCategoryDisplay } from '@/lib/nps-utils';
import type { Form, FormResponse, FormAnswer } from '@/types';

interface SubmissionsViewProps {
  /** Form definition for column headers */
  form: Form;
  /** Submissions to display */
  submissions: FormResponse[];
}

/**
 * Formats an ISO timestamp to British format (DD/MM/YYYY HH:mm).
 */
function formatDate(isoString: string): string {
  const date = new Date(isoString);
  const day = date.getDate().toString().padStart(2, '0');
  const month = (date.getMonth() + 1).toString().padStart(2, '0');
  const year = date.getFullYear();
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${day}/${month}/${year} ${hours}:${minutes}`;
}

/**
 * Truncates text to a maximum length.
 */
function truncateText(text: string, maxLength: number = 100): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
}

/**
 * Renders a cell value based on field type.
 */
function renderCellValue(
  fieldType: string,
  value: FormAnswer | undefined,
  onExpandText?: (text: string) => void
): React.ReactNode {
  if (value === undefined || value === null || value === '') {
    return <span className="text-muted-foreground">—</span>;
  }

  switch (fieldType) {
    case 'star-rating':
      return <StarDisplay value={value as number} />;

    case 'nps-score': {
      const score = value as number;
      const category = getNPSCategory(score);
      const display = getNPSCategoryDisplay(category);
      return (
        <div className="flex items-center gap-2">
          <span className="font-medium">{score}</span>
          <Badge variant={display.variant}>{display.label}</Badge>
        </div>
      );
    }

    case 'textarea': {
      const text = value as string;
      if (text.length > 100 && onExpandText) {
        return (
          <Button
            variant="link"
            className="h-auto p-0 text-left font-normal"
            onClick={() => onExpandText(text)}
          >
            {truncateText(text)}
          </Button>
        );
      }
      return <span>{text}</span>;
    }

    default:
      return <span>{String(value)}</span>;
  }
}

/**
 * Displays form submissions in a table.
 */
export function SubmissionsView({ form, submissions }: SubmissionsViewProps) {
  const [expandedText, setExpandedText] = useState<string | null>(null);

  // Sort fields by order for consistent column display
  const sortedFields = [...form.fields].sort((a, b) => a.order - b.order);

  if (submissions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <p className="text-lg font-medium text-muted-foreground">
          No submissions yet
        </p>
        <p className="text-sm text-muted-foreground">
          Submissions will appear here once the form is completed.
        </p>
      </div>
    );
  }

  return (
    <>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[150px]">Date</TableHead>
              {sortedFields.map((field) => (
                <TableHead key={field.id}>{field.label}</TableHead>
              ))}
            </TableRow>
          </TableHeader>
          <TableBody>
            {submissions
              .slice()
              .sort(
                (a, b) =>
                  new Date(b.submittedAt).getTime() -
                  new Date(a.submittedAt).getTime()
              )
              .map((submission) => (
                <TableRow key={submission.id}>
                  <TableCell className="font-medium">
                    {formatDate(submission.submittedAt)}
                  </TableCell>
                  {sortedFields.map((field) => (
                    <TableCell key={field.id}>
                      {renderCellValue(
                        field.type,
                        submission.answers[field.id],
                        setExpandedText
                      )}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!expandedText} onOpenChange={() => setExpandedText(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Full Comment</DialogTitle>
            <DialogDescription>Complete text of the comment</DialogDescription>
          </DialogHeader>
          <div className="max-h-[400px] overflow-y-auto whitespace-pre-wrap">
            {expandedText}
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
