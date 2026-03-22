import type { NavigateFunction } from 'react-router-dom';

/**
 * Scrolls to a section by ID. When called from a non-home route,
 * navigates home first then waits for the target element to appear
 * in the DOM before scrolling.
 */
export function scrollToSection(
  sectionId: string,
  navigate?: NavigateFunction,
  isHome?: boolean,
) {
  const scroll = () => {
    const el = document.getElementById(sectionId);
    el?.scrollIntoView({ behavior: 'smooth' });
  };

  if (isHome === false && navigate) {
    navigate('/');
    waitForElement(sectionId).then(scroll);
  } else {
    scroll();
  }
}

/** Waits for an element with the given ID to appear in the DOM (max 3s). */
function waitForElement(id: string): Promise<void> {
  return new Promise((resolve) => {
    if (document.getElementById(id)) {
      resolve();
      return;
    }

    const observer = new MutationObserver(() => {
      if (document.getElementById(id)) {
        observer.disconnect();
        resolve();
      }
    });

    observer.observe(document.body, { childList: true, subtree: true });

    // Fallback timeout to avoid hanging forever
    setTimeout(() => {
      observer.disconnect();
      resolve();
    }, 3000);
  });
}
