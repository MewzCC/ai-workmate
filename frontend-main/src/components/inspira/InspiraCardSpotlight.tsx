import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { createPortal } from 'react-dom';
import { createApp, h } from 'vue';
import CardSpotlight from './card-spotlight/CardSpotlight.vue';

export default function InspiraCardSpotlight({ children }: { children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const [slot, setSlot] = useState<HTMLElement | null>(null);

  useLayoutEffect(() => {
    if (!host.current) return;
    // Vue owns the official component; React owns only the portal's content.
    const app = createApp({
      render: () => h(CardSpotlight, {
        class: 'nm-native-spotlight',
        slotClass: 'nm-inspira-slot',
        gradientColor: '#5a377f',
        gradientSize: 300,
        gradientOpacity: 0.25,
      }, () => h('div', {
        class: 'nm-inspira-content',
        ref: element => { if (element instanceof HTMLElement) setSlot(element); },
      })),
    });
    app.mount(host.current);
    return () => app.unmount();
  }, []);

  return <><div className="nm-inspira-card" ref={host} />{slot && createPortal(children, slot)}</>;
}
