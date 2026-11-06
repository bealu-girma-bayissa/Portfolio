import { useState, useEffect } from 'react';

/**
 * Hook to track scroll position and direction
 * @returns {Object} - { scrollY, isScrollingDown, isAtTop }
 */
export function useScroll() {
  const [scrollState, setScrollState] = useState({
    scrollY: 0,
    isScrollingDown: false,
    isAtTop: true,
  });

  useEffect(() => {
    let lastScrollY = 0;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const isScrollingDown = currentScrollY > lastScrollY;
      const isAtTop = currentScrollY < 50;

      setScrollState({
        scrollY: currentScrollY,
        isScrollingDown,
        isAtTop,
      });

      lastScrollY = currentScrollY;
    };

    // Use passive event listener for better performance
    window.addEventListener('scroll', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  return scrollState;
}
