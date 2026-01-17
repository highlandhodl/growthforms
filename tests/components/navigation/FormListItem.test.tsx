/**
 * Component tests for FormListItem
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { FormListItem } from '@/components/navigation/FormListItem'
import type { Form } from '@/types'

// Helper to create a test form
function createTestForm(overrides: Partial<Form> = {}): Form {
  return {
    id: 'test-form-id',
    title: 'Test Form',
    description: 'A test form',
    fields: [],
    createdAt: '2026-01-17T12:00:00.000Z',
    updatedAt: '2026-01-17T12:00:00.000Z',
    status: 'draft',
    ...overrides,
  }
}

describe('FormListItem', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('rendering', () => {
    it('should render form title', () => {
      const form = createTestForm({ title: 'My Form' })
      render(<FormListItem form={form} />)
      expect(screen.getByText('My Form')).toBeInTheDocument()
    })

    it('should render as a button', () => {
      const form = createTestForm()
      render(<FormListItem form={form} />)
      expect(screen.getByRole('button')).toBeInTheDocument()
    })

    it('should truncate long titles', () => {
      const form = createTestForm({ title: 'A Very Long Form Title That Should Be Truncated' })
      render(<FormListItem form={form} />)
      const title = screen.getByText('A Very Long Form Title That Should Be Truncated')
      expect(title).toHaveClass('truncate')
    })
  })

  describe('collapsed state', () => {
    it('should show initial when collapsed', () => {
      const form = createTestForm({ title: 'My Form' })
      render(<FormListItem form={form} isCollapsed />)
      expect(screen.getByText('M')).toBeInTheDocument()
    })

    it('should show uppercase initial', () => {
      const form = createTestForm({ title: 'lowercase form' })
      render(<FormListItem form={form} isCollapsed />)
      expect(screen.getByText('L')).toBeInTheDocument()
    })

    it('should have title attribute when collapsed', () => {
      const form = createTestForm({ title: 'My Form' })
      render(<FormListItem form={form} isCollapsed />)
      expect(screen.getByRole('button')).toHaveAttribute('title', 'My Form')
    })

    it('should not have title attribute when expanded', () => {
      const form = createTestForm({ title: 'My Form' })
      render(<FormListItem form={form} isCollapsed={false} />)
      expect(screen.getByRole('button')).not.toHaveAttribute('title')
    })
  })

  describe('active state', () => {
    it('should have aria-current when active', () => {
      const form = createTestForm()
      render(<FormListItem form={form} isActive />)
      expect(screen.getByRole('button')).toHaveAttribute('aria-current', 'page')
    })

    it('should not have aria-current when not active', () => {
      const form = createTestForm()
      render(<FormListItem form={form} isActive={false} />)
      expect(screen.getByRole('button')).not.toHaveAttribute('aria-current')
    })

    it('should have active styling when active', () => {
      const form = createTestForm()
      render(<FormListItem form={form} isActive />)
      expect(screen.getByRole('button')).toHaveClass('bg-accent')
    })

    it('should not have active styling when not active', () => {
      const form = createTestForm()
      render(<FormListItem form={form} isActive={false} />)
      expect(screen.getByRole('button')).not.toHaveClass('font-medium')
    })
  })

  describe('interaction', () => {
    it('should call onSelect when clicked', () => {
      const onSelect = vi.fn()
      const form = createTestForm({ id: 'form-123' })
      render(<FormListItem form={form} onSelect={onSelect} />)

      fireEvent.click(screen.getByRole('button'))

      expect(onSelect).toHaveBeenCalledWith('form-123')
    })

    it('should call onSelect on Enter key', () => {
      const onSelect = vi.fn()
      const form = createTestForm({ id: 'form-123' })
      render(<FormListItem form={form} onSelect={onSelect} />)

      fireEvent.keyDown(screen.getByRole('button'), { key: 'Enter' })

      expect(onSelect).toHaveBeenCalledWith('form-123')
    })

    it('should call onSelect on Space key', () => {
      const onSelect = vi.fn()
      const form = createTestForm({ id: 'form-123' })
      render(<FormListItem form={form} onSelect={onSelect} />)

      fireEvent.keyDown(screen.getByRole('button'), { key: ' ' })

      expect(onSelect).toHaveBeenCalledWith('form-123')
    })

    it('should not throw when clicked without onSelect', () => {
      const form = createTestForm()
      render(<FormListItem form={form} />)

      expect(() => {
        fireEvent.click(screen.getByRole('button'))
      }).not.toThrow()
    })
  })

  describe('styling', () => {
    it('should have hover styles', () => {
      const form = createTestForm()
      render(<FormListItem form={form} />)
      expect(screen.getByRole('button')).toHaveClass('hover:bg-accent')
    })

    it('should have focus-visible styles', () => {
      const form = createTestForm()
      render(<FormListItem form={form} />)
      expect(screen.getByRole('button')).toHaveClass('focus-visible:ring-2')
    })

    it('should have rounded corners', () => {
      const form = createTestForm()
      render(<FormListItem form={form} />)
      expect(screen.getByRole('button')).toHaveClass('rounded-md')
    })
  })
})
