/**
 * Hook for managing sidebar navigation state with localStorage persistence.
 */
import { useState, useCallback, useEffect } from 'react';
import { getItem, saveItem } from '@/lib/storage';
import { STORAGE_KEYS } from '@/types';

interface UseNavigationStateReturn {
  /** Whether the sidebar is collapsed */
  isCollapsed: boolean;
  /** Toggle the sidebar collapsed state */
  toggleCollapsed: () => void;
  /** Set the sidebar collapsed state directly */
  setCollapsed: (collapsed: boolean) => void;
}

/**
 * Manages sidebar collapse state with persistence to localStorage.
 */
export function useNavigationState(): UseNavigationStateReturn {
  const [isCollapsed, setIsCollapsed] = useState<boolean>(() => {
    return getItem<boolean>(STORAGE_KEYS.SIDEBAR_COLLAPSED, false);
  });

  // Persist to localStorage when state changes
  useEffect(() => {
    saveItem(STORAGE_KEYS.SIDEBAR_COLLAPSED, isCollapsed);
  }, [isCollapsed]);

  const toggleCollapsed = useCallback(() => {
    setIsCollapsed((prev) => !prev);
  }, []);

  const setCollapsed = useCallback((collapsed: boolean) => {
    setIsCollapsed(collapsed);
  }, []);

  return {
    isCollapsed,
    toggleCollapsed,
    setCollapsed,
  };
}
