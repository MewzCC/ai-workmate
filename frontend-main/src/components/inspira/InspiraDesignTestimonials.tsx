import { useEffect, useLayoutEffect, useRef } from 'react';
import { createApp, h, shallowReactive, type App } from 'vue';
import DesignTestimonials from './design-testimonials/DesignTestimonials.vue';

export interface DesignStory { quote: string; author: string; role: string; company: string }
interface Props {
  items: DesignStory[];
  title: string;
  paused: boolean;
  previousLabel: string;
  nextLabel: string;
  onChange: (index: number) => void;
}

export default function InspiraDesignTestimonials(props: Props) {
  const host = useRef<HTMLDivElement>(null);
  const state = useRef(shallowReactive({ ...props }));
  useLayoutEffect(() => { Object.assign(state.current, props); }, [props]);
  useEffect(() => {
    let app: App | undefined;
    let cancelled = false;
    queueMicrotask(() => {
      if (cancelled || !host.current) return;
      app = createApp({ render: () => h(DesignTestimonials, {
        title: state.current.title, testimonials: state.current.items, duration: 3000,
        paused: state.current.paused,
        previousLabel: state.current.previousLabel, nextLabel: state.current.nextLabel,
        onChange: (index: number) => state.current.onChange(index),
      }) });
      app.mount(host.current);
    });
    return () => { cancelled = true; app?.unmount(); };
  }, []);
  return <div className="nm-native-design-testimonials" ref={host} />;
}
