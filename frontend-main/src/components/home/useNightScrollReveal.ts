import { useLayoutEffect, type RefObject } from 'react';

const revealSelector = [
  '.nm-section-heading', '.nm-capability', '.nm-work-heading', '.nm-workflows', '.nm-work-panel',
  '.nm-stories-heading', '.nm-stories-board', '.nm-stories-foot', '.nm-global-panel',
  '.nm-global-features > article', '.nm-global > .nm-button', '.nm-trust-grid > article',
  '.nm-trust-caption', '.nm-finale > *',
].join(',');

export default function useNightScrollReveal(root: RefObject<HTMLDivElement>, paused: boolean) {
  useLayoutEffect(() => {
    const page = root.current;
    if (!page) return;
    const targets = Array.from(page.querySelectorAll<HTMLElement>(revealSelector));
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const show = (element: HTMLElement, instant = false) => {
      element.dataset.nmScroll = instant ? 'instant' : 'shown';
      observer.unobserve(element);
    };
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) show(entry.target as HTMLElement);
    }), { rootMargin: '0px 0px -32px 0px', threshold: 0 });
    targets.forEach(element => {
      // Keep already-read content visible after pause/resume or a mode change.
      if (paused || preference.matches || element.dataset.nmScroll === 'shown' || element.dataset.nmScroll === 'instant'
        || element.getBoundingClientRect().top < window.innerHeight - 32) {
        show(element, true);
        return;
      }
      const siblings = Array.from(element.parentElement?.children ?? []);
      const staggered = element.matches('.nm-capability, .nm-global-features > article, .nm-trust-grid > article, .nm-finale > *');
      element.style.setProperty('--nm-reveal-delay', `${staggered ? Math.min(siblings.indexOf(element), 3) * 90 : 0}ms`);
      element.dataset.nmScroll = 'pending';
      observer.observe(element);
    });
    const revealAll = () => { if (preference.matches) targets.forEach(element => show(element, true)); };
    const focus = (event: FocusEvent) => {
      if (event.target instanceof Element) {
        const target = event.target.closest<HTMLElement>('[data-nm-scroll="pending"]');
        if (target) show(target, true);
      }
    };
    preference.addEventListener('change', revealAll);
    page.addEventListener('focusin', focus);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', revealAll);
      page.removeEventListener('focusin', focus);
    };
  }, [root, paused]);
}
