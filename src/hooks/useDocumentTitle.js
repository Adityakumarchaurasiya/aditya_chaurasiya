import { useEffect } from 'react';

/**
 * Updates the browser document title for the active route.
 * @param {string} title - Page-specific title prefix.
 */
export function useDocumentTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} | Aditya Portfolio` : 'Aditya | Personal Portfolio';
  }, [title]);
}
