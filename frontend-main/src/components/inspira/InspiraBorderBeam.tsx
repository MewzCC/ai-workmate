import { useLayoutEffect, useRef } from 'react';
import { createApp } from 'vue';
import BorderBeam from './border-beam/BorderBeam.vue';

export default function InspiraBorderBeam() {
  const host = useRef<HTMLSpanElement>(null);

  useLayoutEffect(() => {
    if (!host.current) return;
    const app = createApp(BorderBeam, {
      size: 110,
      duration: 10,
      borderWidth: 1,
      colorFrom: '#ddc2ff',
      colorTo: '#a66de7',
      class: 'nm-native-border',
    });
    app.mount(host.current);
    return () => app.unmount();
  }, []);

  return <span className="nm-inspira-beam" ref={host} aria-hidden="true" />;
}
