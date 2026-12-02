import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import type { DesignStory } from '@/components/inspira/InspiraDesignTestimonials';
import { oaShowcaseCatalog } from '@/components/showcase/oaShowcaseCatalog';
import './oa-stories.css';

const InspiraDesignTestimonials = lazy(() => import('@/components/inspira/InspiraDesignTestimonials'));
type StoryMode = 'features' | 'perspectives';

export default function OaStories({ paused }: { paused: boolean }) {
  const { t } = useTranslation();
  const root = useRef<HTMLElement>(null);
  const [mode, setMode] = useState<StoryMode>('features');
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [manualPaused, setManualPaused] = useState(false);
  const [focused, setFocused] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const items = useMemo(() => t(`stories.${mode}`, { returnObjects: true }) as DesignStory[], [t, mode]);
  const active = items[index] ?? items[0];
  const screenshot = oaShowcaseCatalog[index % oaShowcaseCatalog.length];
  const stopped = paused || manualPaused || focused || hidden || !visible || reduced;
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const motion = () => setReduced(preference.matches);
    const visibility = () => setHidden(document.hidden);
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setLoaded(true);
    }), { threshold: 0.1 });
    if (root.current) observer.observe(root.current);
    preference.addEventListener('change', motion);
    document.addEventListener('visibilitychange', visibility);
    return () => { observer.disconnect(); preference.removeEventListener('change', motion); document.removeEventListener('visibilitychange', visibility); };
  }, []);

  return <section id="oa-stories" className="nm-section nm-stories" ref={root}>
    <div className="nm-stories-heading"><div><p className="nm-kicker"><span />{t('stories.label')}</p><h2>{t('stories.title')}</h2><p>{t('stories.introduction')}</p></div><div className="nm-stories-modes" role="group" aria-label={t('stories.modeLabel')}>{(['features', 'perspectives'] as const).map(value => <button type="button" aria-pressed={mode === value} key={value} onClick={() => { setMode(value); setIndex(0); }}>{t(`stories.${value}Label`)}</button>)}</div></div>
    <div className="nm-stories-board" onFocus={event => setFocused(event.target.matches(':focus-visible'))} onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false); }}>
      <div className="nm-stories-performance">
        {reduced ? <div className="nm-stories-static"><span className="nm-stories-static-number" aria-hidden="true">{String(index + 1).padStart(2, '0')}</span><span className="dt-badge">{active.company}</span><blockquote>{active.quote}</blockquote><div className="nm-stories-static-footer"><div><strong>{active.author}</strong><p>{active.role}</p></div><div><button type="button" onClick={() => setIndex((index - 1 + items.length) % items.length)} aria-label={t('stories.previous')}>←</button><button type="button" onClick={() => setIndex((index + 1) % items.length)} aria-label={t('stories.next')}>→</button></div></div></div>
          : loaded && <Suspense fallback={<p className="nm-stories-loading">{t('stories.loading')}</p>}><InspiraDesignTestimonials items={items} title={t(mode === 'features' ? 'stories.featuresLabel' : 'stories.perspectivesLabel')} paused={stopped} previousLabel={t('stories.previous')} nextLabel={t('stories.next')} onChange={setIndex} /></Suspense>}
      </div>
      <figure className="nm-stories-screen"><a href="/showcase" aria-label={t('stories.openShowcase')}><img src={screenshot.image} width="1600" height="1050" alt={t('showcase.imageAlt', { title: t(`showcase.items.${screenshot.id}.title`) })} loading="lazy" /></a><figcaption><span>{t(`showcase.items.${screenshot.id}.title`)}</span><span>{t('stories.captureLabel')}</span></figcaption><p>{t(`showcase.items.${screenshot.id}.description`)}</p><a className="nm-stories-link" href="/showcase">{t('stories.openShowcase')}<ArrowUpRight size={14} aria-hidden="true" /></a></figure>
    </div>
    <div className="nm-stories-foot"><p>{t(mode === 'features' ? 'stories.featureNote' : 'stories.perspectiveNote')}</p><button type="button" disabled={paused || reduced} aria-pressed={manualPaused || paused || reduced} onClick={() => setManualPaused(value => !value)}>{manualPaused || paused || reduced ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}{t(manualPaused || paused || reduced ? 'stories.resume' : 'stories.pause')}</button></div>
  </section>;
}
