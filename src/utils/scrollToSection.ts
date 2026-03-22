import type { NavigateFunction } from 'react-router-dom';

/**
 * Scrolls to a section by ID. When called from a non-home route,
 * navigates home first then scrolls after the DOM updates.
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
    setTimeout(scroll, 300);
  } else {
    scroll();
  }
}
