import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createApp, h } from 'vue';
import TextHighlight from './text-highlight/TextHighlight.vue';
import TypewriterText from './typewriter-text/TypewriterText.vue';

export function InspiraTextHighlight({ text }: { text: string }) {
  const host = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    if (!host.current) return;
    const app = createApp({
      render: () => h(TextHighlight, {
        class: 'nm-native-highlight',
        duration: 1200,
        delay: 200,
        textEndColor: '#f4ecff',
      }, () => text),
    });
    app.mount(host.current);
    return () => app.unmount();
  }, [text]);
  return <span className="nm-highlight-host" ref={host} />;
}

export function InspiraTypewriterText({ text, paused }: { text: string; paused: boolean }) {
  const shell = useRef<HTMLSpanElement>(null);
  const host = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const animate = visible && !paused && !reduced;

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(preference.matches);
    preference.addEventListener('change', update);
    update();
    return () => preference.removeEventListener('change', update);
  }, []);

  useEffect(() => {
    if (!shell.current) return;
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.2 });
    observer.observe(shell.current);
    return () => observer.disconnect();
  }, []);

  useLayoutEffect(() => {
    if (!host.current || !animate) return;
    const app = createApp(TypewriterText, {
      text,
      as: 'span',
      speed: 24,
      initialDelay: 180,
      loop: false,
      class: 'nm-native-typewriter',
      cursorClass: 'nm-typewriter-cursor',
    });
    app.mount(host.current);
    return () => app.unmount();
  }, [text, animate]);

  return <span className={`nm-typewriter-shell ${animate ? 'is-typing' : 'is-static'}`} ref={shell}>
    <span className="sr-only">{text}</span>
    <span className="nm-typewriter-reserve" aria-hidden="true">{text}</span>
    <span className="nm-typewriter-host" aria-hidden="true" ref={host} />
  </span>;
}
