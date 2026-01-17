/**
 * NPS (Net Promoter Score) utility functions.
 *
 * NPS is a customer loyalty metric that categorises respondents into:
 * - Detractors (0-6): Unhappy customers
 * - Passives (7-8): Satisfied but unenthusiastic
 * - Promoters (9-10): Loyal enthusiasts
 */

/**
 * NPS category classification.
 */
export type NPSCategory = 'detractor' | 'passive' | 'promoter';

/**
 * Returns the NPS category based on score.
 *
 * @param score - NPS score from 0 to 10
 * @returns The category: 'detractor' (0-6), 'passive' (7-8), or 'promoter' (9-10)
 *
 * @example
 * getNPSCategory(5)  // 'detractor'
 * getNPSCategory(7)  // 'passive'
 * getNPSCategory(10) // 'promoter'
 */
export function getNPSCategory(score: number): NPSCategory {
  if (score <= 6) return 'detractor';
  if (score <= 8) return 'passive';
  return 'promoter';
}

/**
 * Returns display information for an NPS category.
 *
 * @param category - The NPS category
 * @returns Object with label (display text) and variant (for styling badges)
 *
 * @example
 * getNPSCategoryDisplay('promoter')
 * // { label: 'Promoter', variant: 'default' }
 */
export function getNPSCategoryDisplay(category: NPSCategory) {
  switch (category) {
    case 'detractor':
      return { label: 'Detractor', variant: 'destructive' as const };
    case 'passive':
      return { label: 'Passive', variant: 'secondary' as const };
    case 'promoter':
      return { label: 'Promoter', variant: 'default' as const };
  }
}
