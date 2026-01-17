/**
 * Utility functions for the GrowthForms application.
 */

import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

/**
 * Combines class names using clsx and tailwind-merge.
 * Handles conditional classes and merges Tailwind CSS classes correctly.
 *
 * @param inputs - Class values to combine (strings, objects, arrays)
 * @returns Combined and merged class name string
 *
 * @example
 * cn('px-2 py-1', 'px-4') // 'py-1 px-4' (px-4 overrides px-2)
 * cn('text-red-500', { 'bg-blue-500': true }) // 'text-red-500 bg-blue-500'
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
