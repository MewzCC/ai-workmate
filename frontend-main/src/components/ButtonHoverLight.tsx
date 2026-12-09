import { useEffect } from 'react';
import './button-hover-light.css';

const svgNamespace = 'http://www.w3.org/2000/svg';
const buttonSelector = 'button, a.nm-button, a.bm-cta, [role="button"]';

export default function ButtonHoverLight() {
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const active = new Map<HTMLElement, () => void>();
    const stopAll = () => { active.forEach(stop => stop()); };
    const play = (button: HTMLElement) => {
      if (reduced.matches || button.matches(':disabled, [aria-disabled="true"]') || button.closest('[inert], .nm-paused')) return;
      active.get(button)?.();
      const width = button.offsetWidth, height = button.offsetHeight;
      if (width < 4 || height < 4) return;
      const style = getComputedStyle(button);
      const radius = (value: string) => Math.max(0, Math.min(parseFloat(value) * (value.includes('%') ? Math.min(width, height) / 100 : 1), (width - 3) / 2, (height - 3) / 2));
      const tl = radius(style.borderTopLeftRadius), tr = radius(style.borderTopRightRadius);
      const bl = radius(style.borderBottomLeftRadius), br = radius(style.borderBottomRightRadius);
      const left = 1.5, top = 1.5, right = width - 1.5, bottom = height - 1.5;
      const startX = left + bl * (1 - Math.SQRT1_2), startY = bottom - bl * (1 - Math.SQRT1_2);
      const endX = right - tr * (1 - Math.SQRT1_2), endY = top + tr * (1 - Math.SQRT1_2);
      const arc = (r: number, clockwise: number, x: number, y: number) => r ? `A ${r} ${r} 0 0 ${clockwise} ${x} ${y}` : `L ${x} ${y}`;
      // Both light rays start at the lower-left corner and meet at the upper-right.
      const paths = [
        `M ${startX} ${startY} ${arc(bl, 1, left, bottom - bl)} V ${top + tl} ${arc(tl, 1, left + tl, top)} H ${right - tr} ${arc(tr, 1, endX, endY)}`,
        `M ${startX} ${startY} ${arc(bl, 0, left + bl, bottom)} H ${right - br} ${arc(br, 0, right, bottom - br)} V ${top + tr} ${arc(tr, 0, endX, endY)}`,
      ];
      const svg = document.createElementNS(svgNamespace, 'svg');
      svg.classList.add('wm-button-hover-light');
      svg.setAttribute('viewBox', `0 0 ${width} ${height}`);
      svg.setAttribute('aria-hidden', 'true');
      svg.setAttribute('focusable', 'false');
      svg.style.color = 'inherit';
      const originalPosition = button.style.position;
      if (style.position === 'static') button.style.position = 'relative';
      const animations: Animation[] = [];
      const stop = () => {
        animations.forEach(animation => { animation.onfinish = null; animation.cancel(); });
        svg.remove();
        if (style.position === 'static') button.style.position = originalPosition;
        active.delete(button);
      };
      active.set(button, stop);
      button.appendChild(svg);
      for (const d of paths) {
        for (const glow of [true, false]) {
          const path = document.createElementNS(svgNamespace, 'path');
          path.setAttribute('d', d);
          path.setAttribute('pathLength', '100');
          path.setAttribute('class', glow ? 'wm-button-light-glow' : 'wm-button-light-ray');
          svg.appendChild(path);
          const animation = path.animate([
            { strokeDashoffset: '20', opacity: 0, offset: 0 },
            { opacity: glow ? 0.28 : 1, offset: 0.12 },
            { strokeDashoffset: '-100', opacity: glow ? 0.28 : 1, offset: 0.82 },
            { strokeDashoffset: '-100', opacity: 0, offset: 1 },
          ], { duration: 1500, easing: 'cubic-bezier(.22,.7,.3,1)', iterations: 1, fill: 'both' });
          animations.push(animation);
        }
      }
      animations[animations.length - 1].onfinish = stop;
    };
    const over = (event: PointerEvent) => {
      if (!fine.matches || event.pointerType !== 'mouse' || !(event.target instanceof Element)) return;
      const button = event.target.closest<HTMLElement>(buttonSelector);
      if (button && (!(event.relatedTarget instanceof Node) || !button.contains(event.relatedTarget))) play(button);
    };
    const out = (event: PointerEvent) => {
      if (!(event.target instanceof Element)) return;
      const button = event.target.closest<HTMLElement>(buttonSelector);
      if (button && (!(event.relatedTarget instanceof Node) || !button.contains(event.relatedTarget))) active.get(button)?.();
    };
    const focus = (event: FocusEvent) => {
      if (!(event.target instanceof HTMLElement)) return;
      if (event.target.matches(buttonSelector) && event.target.matches(':focus-visible')) play(event.target);
    };
    document.addEventListener('pointerover', over);
    document.addEventListener('pointerout', out);
    document.addEventListener('focusin', focus);
    reduced.addEventListener('change', stopAll);
    fine.addEventListener('change', stopAll);
    window.addEventListener('blur', stopAll);
    return () => {
      stopAll();
      document.removeEventListener('pointerover', over);
      document.removeEventListener('pointerout', out);
      document.removeEventListener('focusin', focus);
      reduced.removeEventListener('change', stopAll);
      fine.removeEventListener('change', stopAll);
      window.removeEventListener('blur', stopAll);
    };
  }, []);
  return null;
}
