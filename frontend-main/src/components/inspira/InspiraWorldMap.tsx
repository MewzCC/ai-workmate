import { useLayoutEffect, useRef } from 'react';
import { createApp, h, shallowReactive } from 'vue';
import WorldMap from './world-map/WorldMap.vue';

export interface MapConnection {
  start: { lat: number; lng: number; label?: string };
  end: { lat: number; lng: number; label?: string };
}

export default function InspiraWorldMap({ dots, animated }: { dots: MapConnection[]; animated: boolean }) {
  const host = useRef<HTMLDivElement>(null);
  const state = useRef(shallowReactive({ dots, animated }));
  useLayoutEffect(() => {
    if (!host.current) return;
    const app = createApp({ render: () => h(WorldMap, {
      dots: state.current.dots, animated: state.current.animated,
      lineColor: '#bca2ff', mapColor: '#71627f', mapBgColor: 'transparent',
    }) });
    app.mount(host.current);
    return () => app.unmount();
  }, []);
  useLayoutEffect(() => { Object.assign(state.current, { dots, animated }); }, [dots, animated]);
  return <div className="nm-world-map" ref={host} />;
}
