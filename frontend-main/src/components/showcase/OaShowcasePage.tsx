import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowUpRight, Grid2X2, Hand, LayoutList, LoaderCircle, X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import BrandMark from '@/components/BrandMark';
import InspiraLiquidGlass from '@/components/inspira/InspiraLiquidGlass';
import { oaShowcaseCatalog, oaShowcaseUrl, type ShowcaseId } from './oaShowcaseCatalog';
import type { CardData } from '@/components/inspira/infinite-grid/types';
import '../home/noir-marketing.css';
import './oa-showcase.css';

const InspiraInfiniteGrid = lazy(() => import('@/components/inspira/InspiraInfiniteGrid'));

export default function OaShowcasePage() {
  const { t } = useTranslation();
  const [category, setCategory] = useState<ShowcaseId | 'all'>('all');
  const [list, setList] = useState(false);
  const [ready, setReady] = useState(false);
  const [unavailable, setUnavailable] = useState(false);
  const [hidden, setHidden] = useState(document.hidden);
  const [reduced, setReduced] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [selected, setSelected] = useState<ShowcaseId | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const cards = useMemo(() => oaShowcaseCatalog.filter(item => category === 'all' || item.id === category).map(item => ({
    ...item, title: t(`showcase.items.${item.id}.title`), description: t(`showcase.items.${item.id}.description`),
    badge: t('showcase.captured'), tags: [t(`showcase.items.${item.id}.category`)], date: '2026.11.04',
  })), [category, t]);
  const staticView = list || reduced || unavailable;
  const active = oaShowcaseCatalog.find(item => item.id === selected);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onMotion = () => setReduced(preference.matches);
    const onVisibility = () => setHidden(document.hidden);
    preference.addEventListener('change', onMotion);
    document.addEventListener('visibilitychange', onVisibility);
    return () => { preference.removeEventListener('change', onMotion); document.removeEventListener('visibilitychange', onVisibility); };
  }, []);
  useEffect(() => {
    if (selected && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [selected]);

  const selectCard = (card: CardData) => {
    const item = oaShowcaseCatalog.find(item => item.image === card.image);
    if (item) setSelected(item.id);
  };
  const close = () => { dialog.current?.close(); setSelected(null); };

  return <div className="nm-site og-site">
    <header className="nm-header og-header">
      <InspiraLiquidGlass />
      <a className="nm-brand" href="/"><span className="nm-brand-mark" aria-hidden="true"><BrandMark size={30} /></span><strong>{t('marketing.brand')}</strong></a>
      <a className="og-home" href="/"><ArrowLeft size={14} aria-hidden="true" />{t('showcase.back')}</a>
      <div className="nm-header-actions"><LanguageSwitcher /><a href={oaShowcaseUrl()} className="nm-button nm-button-secondary"><span>{t('architecture.enter')}</span><ArrowUpRight size={16} aria-hidden="true" /></a></div>
    </header>
    <main className="og-main">
      <div className="og-intro"><div><p className="nm-kicker"><span />{t('showcase.label')}</p><h1>{t('showcase.title')}</h1><p>{t('showcase.introduction')}</p></div><div className="og-view-controls"><span>{t('showcase.count', { count: oaShowcaseCatalog.length })}</span><button type="button" onClick={() => { setList(value => !value); setReady(false); }} aria-pressed={staticView}>{staticView ? <Grid2X2 size={15} /> : <LayoutList size={15} />}{t(staticView ? 'showcase.infinite' : 'showcase.list')}</button></div></div>
      <div className="og-categories" role="group" aria-label={t('showcase.filter')}>
        {(['all', ...oaShowcaseCatalog.map(item => item.id)] as const).map(id => <button type="button" key={id} aria-pressed={category === id} onClick={() => { setCategory(id); setReady(false); }}>{id === 'all' ? t('showcase.all') : t(`showcase.items.${id}.category`)}</button>)}
      </div>
      <div className={`og-wall ${staticView ? 'is-list' : ''}`}>
        {staticView ? <div className="og-static-grid">{cards.map(card => <button type="button" className="og-static-card" onClick={() => setSelected(card.id)} key={card.id}><img src={card.image} alt={t('showcase.imageAlt', { title: card.title })} width="1600" height="1050" /><span><strong>{card.title}</strong><ArrowUpRight size={17} aria-hidden="true" /></span><p>{card.description}</p></button>)}</div>
          : <Suspense fallback={<div className="og-loading"><LoaderCircle aria-hidden="true" />{t('showcase.loading')}</div>}><InspiraInfiniteGrid cards={cards} paused={!!selected || hidden} onSelect={selectCard} onReady={() => setReady(true)} onUnavailable={() => setUnavailable(true)} /></Suspense>}
        {!staticView && !ready && <div className="og-loading" role="status"><LoaderCircle aria-hidden="true" />{t('showcase.loading')}</div>}
      </div>
      <div className="og-bottom"><div className="og-shortcuts" aria-label={t('showcase.openPreview')}>{oaShowcaseCatalog.map(item => <button type="button" key={item.id} onClick={() => setSelected(item.id)}>{t(`showcase.items.${item.id}.title`)}<ArrowUpRight size={12} aria-hidden="true" /></button>)}</div><p className="og-hint">{!staticView && <Hand size={14} aria-hidden="true" />}{t(unavailable ? 'showcase.unavailable' : staticView ? 'showcase.staticHint' : 'showcase.hint')}</p><p className="og-provenance">{t('showcase.provenance')}</p></div>
    </main>
    {active && <dialog className="og-dialog" ref={dialog} onClose={() => setSelected(null)} onClick={event => { if (event.target === event.currentTarget) { const box = event.currentTarget.getBoundingClientRect(); if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) close(); } }} aria-labelledby="og-detail-title">
      <button type="button" className="og-dialog-close" onClick={close} aria-label={t('showcase.close')}><X size={19} /></button>
      <div className="og-dialog-image"><img src={active.image} alt={t('showcase.imageAlt', { title: t(`showcase.items.${active.id}.title`) })} width="1600" height="1050" /></div>
      <div className="og-dialog-copy"><span>{t(`showcase.items.${active.id}.category`)}</span><h2 id="og-detail-title">{t(`showcase.items.${active.id}.title`)}</h2><p>{t(`showcase.items.${active.id}.description`)}</p><ul>{(t(`showcase.items.${active.id}.details`, { returnObjects: true }) as string[]).map(detail => <li key={detail}>{detail}</li>)}</ul><p className="og-detail-source">{t(`showcase.items.${active.id}.source`)}</p><a className="nm-button" href={oaShowcaseUrl(active.route)}>{t('showcase.openOa')}<ArrowUpRight size={16} /></a><small>{t('showcase.permissionNote')}</small></div>
    </dialog>}
  </div>;
}
