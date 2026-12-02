import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Globe2, MapPin, Network, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const InspiraWorldMap = lazy(() => import('@/components/inspira/InspiraWorldMap'));
const origin = { lat: 31.2304, lng: 121.4737 };
const destinations = [
  { lat: 1.3521, lng: 103.8198 }, { lat: 35.6762, lng: 139.6503 },
  { lat: 25.2048, lng: 55.2708 }, { lat: 51.5074, lng: -0.1278 },
  { lat: -33.8688, lng: 151.2093 }, { lat: 37.7749, lng: -122.4194 },
];

export default function GlobalCollaboration({ paused, onEnter }: { paused: boolean; onEnter: () => void }) {
  const { t } = useTranslation();
  const root = useRef<HTMLElement>(null);
  const [visible, setVisible] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const cities = t('night.global.cities', { returnObjects: true }) as string[];
  const originLabel = t('night.global.origin');
  const dots = useMemo(() => destinations.map((end, i) => ({ start: { ...origin, label: originLabel }, end: { ...end, label: cities[i] } })), [originLabel, cities]);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const change = () => setReduced(preference.matches);
    preference.addEventListener('change', change);
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      setVisible(entry.isIntersecting);
      if (entry.isIntersecting) setLoaded(true);
    }), { rootMargin: '150px' });
    if (root.current) observer.observe(root.current);
    return () => { observer.disconnect(); preference.removeEventListener('change', change); };
  }, []);

  return <section className="nm-section nm-global" id="global" ref={root}>
    <div className="nm-section-heading"><p className="nm-kicker"><span />{t('night.global.label')}</p><h2>{t('night.global.title')}</h2><p>{t('night.global.body')}</p></div>
    <div className="nm-global-panel">
      <div className="nm-global-top"><span><MapPin size={13} aria-hidden="true" />{originLabel}</span><span>{t('night.global.mapLabel')}</span></div>
      <div className="nm-global-map" role="img" aria-label={t('night.global.mapAria')}>
        {loaded && <Suspense fallback={<span className="nm-map-loading">{t('night.global.loading')}</span>}><InspiraWorldMap dots={dots} animated={visible && !paused && !reduced} /></Suspense>}
      </div>
      <div className="nm-global-routes"><span>{t('night.global.routeLabel')}</span><div>{cities.map(city => <span key={city}><i />{city}</span>)}</div></div>
      <div className="nm-global-note"><ShieldCheck size={13} aria-hidden="true" /><p>{t('night.global.note')}</p></div>
    </div>
    <div className="nm-global-features">{(t('night.global.features', { returnObjects: true }) as { title: string; body: string }[]).map((item, i) => {
      const Icon = [Globe2, Network, ShieldCheck][i];
      return <article key={item.title}><Icon size={20} strokeWidth={1.4} aria-hidden="true" /><h3>{item.title}</h3><p>{item.body}</p></article>;
    })}</div>
    <button className="nm-button nm-button-secondary" type="button" onClick={onEnter}>{t('night.global.cta')}<ArrowUpRight size={16} aria-hidden="true" /></button>
  </section>;
}
