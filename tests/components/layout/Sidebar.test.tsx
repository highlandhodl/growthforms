/**
 * Component tests for Sidebar
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Sidebar } from '@/components/layout/Sidebar'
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

describe('Sidebar', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('rendering', () => {
    it('should render as navigation element', () => {
      render(<Sidebar />)
      expect(screen.getByRole('navigation', { name: 'Form navigation' })).toBeInTheDocument()
    })

    it('should render empty state message when no forms', () => {
      render(<Sidebar forms={[]} />)
      expect(
        screen.getByText('No forms yet. Create your first form to get started.')
      ).toBeInTheDocument()
    })

    it('should not render empty message when collapsed', () => {
      render(<Sidebar forms={[]} isCollapsed />)
      expect(
        screen.queryByText('No forms yet. Create your first form to get started.')
      ).not.toBeInTheDocument()
    })

    it('should render form list', () => {
      const forms = [
        createTestForm({ id: 'f1', title: 'Form One' }),
        createTestForm({ id: 'f2', title: 'Form Two' }),
      ]
      render(<Sidebar forms={forms} />)
      expect(screen.getByText('Form One')).toBeInTheDocument()
      expect(screen.getByText('Form Two')).toBeInTheDocument()
    })

    it('should render collapse button', () => {
      render(<Sidebar />)
      expect(
        screen.getByRole('button', { name: 'Collapse sidebar' })
      ).toBeInTheDocument()
    })

    it('should render expand button when collapsed', () => {
      render(<Sidebar isCollapsed />)
      expect(
        screen.getByRole('button', { name: 'Expand sidebar' })
      ).toBeInTheDocument()
    })
  })

  describe('interaction', () => {
    it('should call onFormSelect when form is clicked', () => {
      const onFormSelect = vi.fn()
      const forms = [createTestForm({ id: 'f1', title: 'Form One' })]
      render(<Sidebar forms={forms} onFormSelect={onFormSelect} />)

      fireEvent.click(screen.getByText('Form One'))

      expect(onFormSelect).toHaveBeenCalledWith('f1')
    })

    it('should call onToggleCollapse when collapse button is clicked', () => {
      const onToggleCollapse = vi.fn()
      render(<Sidebar onToggleCollapse={onToggleCollapse} />)

      fireEvent.click(screen.getByRole('button', { name: 'Collapse sidebar' }))

      expect(onToggleCollapse).toHaveBeenCalledTimes(1)
    })

    it('should call onToggleCollapse when expand button is clicked', () => {
      const onToggleCollapse = vi.fn()
      render(<Sidebar isCollapsed onToggleCollapse={onToggleCollapse} />)

      fireEvent.click(screen.getByRole('button', { name: 'Expand sidebar' }))

      expect(onToggleCollapse).toHaveBeenCalledTimes(1)
    })
  })

  describe('active state', () => {
    it('should highlight active form', () => {
      const forms = [
        createTestForm({ id: 'f1', title: 'Form One' }),
        createTestForm({ id: 'f2', title: 'Form Two' }),
      ]
      render(<Sidebar forms={forms} activeFormId="f1" />)

      const activeButton = screen.getByText('Form One').closest('button')
      expect(activeButton).toHaveAttribute('aria-current', 'page')
    })

    it('should not highlight inactive forms', () => {
      const forms = [
        createTestForm({ id: 'f1', title: 'Form One' }),
        createTestForm({ id: 'f2', title: 'Form Two' }),
      ]
      render(<Sidebar forms={forms} activeFormId="f1" />)

      const inactiveButton = screen.getByText('Form Two').closest('button')
      expect(inactiveButton).not.toHaveAttribute('aria-current')
    })
  })

  describe('collapsed state', () => {
    it('should have narrow width when collapsed', () => {
      render(<Sidebar isCollapsed />)
      const nav = screen.getByRole('navigation', { name: 'Form navigation' })
      expect(nav).toHaveClass('w-[60px]')
    })

    it('should have wide width when expanded', () => {
      render(<Sidebar isCollapsed={false} />)
      const nav = screen.getByRole('navigation', { name: 'Form navigation' })
      expect(nav).toHaveClass('w-[250px]')
    })
  })
})
