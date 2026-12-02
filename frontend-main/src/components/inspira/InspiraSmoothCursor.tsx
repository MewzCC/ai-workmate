import { useEffect, useLayoutEffect, useRef, useState, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import { createApp } from 'vue';
import SmoothCursor from './smooth-cursor/SmoothCursor.vue';

export default function InspiraSmoothCursor({ surface }: { surface: RefObject<HTMLDivElement> }) {
  const host = useRef<HTMLDivElement>(null);
  const [enabled, setEnabled] = useState(false);
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setEnabled(fine.matches && !reduced.matches);
    update();
    fine.addEventListener('change', update);
    reduced.addEventListener('change', update);
    return () => { fine.removeEventListener('change', update); reduced.removeEventListener('change', update); };
  }, []);
  useLayoutEffect(() => {
    if (!enabled || !host.current || !surface.current) return;
    const app = createApp(SmoothCursor, { target: surface.current });
    app.mount(host.current);
    return () => app.unmount();
  }, [enabled, surface]);
  return enabled ? createPortal(<div className="bm-smooth-cursor-host" aria-hidden="true" ref={host} />, document.body) : null;
}
