import { useLayoutEffect, useRef } from 'react';
import { createApp } from 'vue';
import LiquidGlass from './liquid-glass/LiquidGlass.vue';

export default function InspiraLiquidGlass() {
  const host = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!host.current) return;
    const app = createApp(LiquidGlass, {
      containerClass: 'nm-native-liquid-glass',
      radius: 18, border: 0.18, lightness: 50, alpha: 0.95,
      blur: 8, displace: 0.5, scale: -50,
      rOffset: 0, gOffset: 3, bOffset: 6, frost: 0.06,
    });
    app.mount(host.current);
    return () => app.unmount();
  }, []);
  return <div className="nm-liquid-glass-host" ref={host} aria-hidden="true" />;
}
