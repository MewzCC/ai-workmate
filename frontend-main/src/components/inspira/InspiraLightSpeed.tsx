import { useLayoutEffect, useRef } from 'react';
import { createApp } from 'vue';
import LightSpeed from './light-speed/LightSpeed.vue';

export default function InspiraLightSpeed() {
  const host = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    if (!host.current) return;
    const app = createApp(LightSpeed, { effectOptions: {
      distortion: 'xyDistortion',
      fov: 100, length: 320, roadWidth: 8, islandWidth: 1.5,
      totalSideLightSticks: 16, lightPairsPerRoadWay: 24,
      movingAwaySpeed: [75, 100], movingCloserSpeed: [-130, -170],
      colors: {
        roadColor: 0x08080e, islandColor: 0x0b0912, background: 0x08080e,
        shoulderLines: 0x241a34, brokenLines: 0x241a34,
        leftCars: [0xbca2ff, 0x9673d3, 0xd9c8ff],
        rightCars: [0x9ae6d5, 0x6faeae, 0xc6eee5], sticks: 0xbca2ff,
      },
    } });
    app.mount(host.current);
    return () => app.unmount();
  }, []);
  return <div className="nm-transition-light-speed" ref={host} aria-hidden="true" />;
}
