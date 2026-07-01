import { useEffect } from 'react';

// Keeps the browser tab title in sync with the current page.
export function useDocumentTitle(title) {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = title ? `${title} | ACHS MCJROTC` : 'ACHS MCJROTC';
    return () => {
      document.title = previousTitle;
    };
  }, [title]);
}
