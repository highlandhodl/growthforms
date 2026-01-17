/**
 * Component tests for Layout
 */
import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent } from '@testing-library/react'
import { Layout } from '@/components/layout/Layout'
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

describe('Layout', () => {
  beforeEach(() => {
    vi.clearAllMocks()
  })

  describe('rendering', () => {
    it('should render children', () => {
      render(
        <Layout>
          <div>Test Content</div>
        </Layout>
      )
      expect(screen.getByText('Test Content')).toBeInTheDocument()
    })

    it('should render Header', () => {
      render(
        <Layout>
          <div>Content</div>
        </Layout>
      )
      expect(screen.getByText('GrowthForms')).toBeInTheDocument()
    })

    it('should render Sidebar', () => {
      render(
        <Layout>
          <div>Content</div>
        </Layout>
      )
      expect(screen.getByRole('navigation', { name: 'Form navigation' })).toBeInTheDocument()
    })

    it('should render main content area', () => {
      render(
        <Layout>
          <div>Content</div>
        </Layout>
      )
      expect(screen.getByRole('main')).toBeInTheDocument()
    })

    it('should render forms in sidebar', () => {
      const forms = [createTestForm({ id: 'f1', title: 'My Form' })]
      render(
        <Layout forms={forms}>
          <div>Content</div>
        </Layout>
      )
      expect(screen.getByText('My Form')).toBeInTheDocument()
    })
  })

  describe('interaction', () => {
    it('should call onCreateFormClick when Create Form is clicked', () => {
      const onCreateFormClick = vi.fn()
      render(
        <Layout onCreateFormClick={onCreateFormClick}>
          <div>Content</div>
        </Layout>
      )

      fireEvent.click(screen.getByRole('button', { name: /create form/i }))

      expect(onCreateFormClick).toHaveBeenCalledTimes(1)
    })

    it('should call onFormSelect when form is selected', () => {
      const onFormSelect = vi.fn()
      const forms = [createTestForm({ id: 'f1', title: 'My Form' })]
      render(
        <Layout forms={forms} onFormSelect={onFormSelect}>
          <div>Content</div>
        </Layout>
      )

      fireEvent.click(screen.getByText('My Form'))

      expect(onFormSelect).toHaveBeenCalledWith('f1')
    })

    it('should call onToggleCollapse when collapse button is clicked', () => {
      const onToggleCollapse = vi.fn()
      render(
        <Layout onToggleCollapse={onToggleCollapse}>
          <div>Content</div>
        </Layout>
      )

      fireEvent.click(screen.getByRole('button', { name: 'Collapse sidebar' }))

      expect(onToggleCollapse).toHaveBeenCalledTimes(1)
    })
  })

  describe('props passing', () => {
    it('should pass activeFormId to Sidebar', () => {
      const forms = [
        createTestForm({ id: 'f1', title: 'Form One' }),
        createTestForm({ id: 'f2', title: 'Form Two' }),
      ]
      render(
        <Layout forms={forms} activeFormId="f1">
          <div>Content</div>
        </Layout>
      )

      const activeButton = screen.getByText('Form One').closest('button')
      expect(activeButton).toHaveAttribute('aria-current', 'page')
    })

    it('should pass isCollapsed to Sidebar', () => {
      render(
        <Layout isCollapsed>
          <div>Content</div>
        </Layout>
      )

      const nav = screen.getByRole('navigation', { name: 'Form navigation' })
      expect(nav).toHaveClass('w-[60px]')
    })
  })

  describe('structure', () => {
    it('should have full-height container', () => {
      const { container } = render(
        <Layout>
          <div>Content</div>
        </Layout>
      )

      const wrapper = container.firstChild
      expect(wrapper).toHaveClass('h-screen')
    })

    it('should have flex layout', () => {
      const { container } = render(
        <Layout>
          <div>Content</div>
        </Layout>
      )

      const wrapper = container.firstChild
      expect(wrapper).toHaveClass('flex')
    })
  })
})
