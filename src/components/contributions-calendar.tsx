'use client';

import { useEffect, useRef } from 'react';
import GitHubCalendar from 'react-github-calendar';

const darkTheme = {
  dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
};

export function ContributionsCalendar() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const scrollToLatest = () => {
      const scroller = root.querySelector(
        '.react-activity-calendar__scroll-container',
      );
      if (!(scroller instanceof HTMLElement)) return false;

      const isLoaded = Boolean(root.textContent?.includes('contributions in'));
      if (!isLoaded) return false;

      scroller.scrollLeft = scroller.scrollWidth;
      return scroller.scrollWidth > scroller.clientWidth;
    };

    if (scrollToLatest()) return;

    const observer = new MutationObserver(() => {
      if (scrollToLatest()) observer.disconnect();
    });
    observer.observe(root, { childList: true, subtree: true });

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      <GitHubCalendar
        username='sudeepgtm777'
        blockSize={10}
        blockMargin={3}
        theme={darkTheme}
        colorScheme='dark'
      />
    </div>
  );
}
