import { lazy, Suspense } from 'react';
import { X } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import BrandMark from '@/components/BrandMark';
import './mode-transition.css';

const InspiraLightSpeed = lazy(() => import('@/components/inspira/InspiraLightSpeed').catch(() => ({ default: () => <></> })));

export default function ModeTransition({ night, onSkip }: { night: boolean; onSkip: () => void }) {
  const { t } = useTranslation();
  return <div className={`nm-mode-transition ${night ? 'to-night' : 'to-day'}`}>
    {night ? <><Suspense fallback={null}><InspiraLightSpeed /></Suspense><div className="nm-transition-shade" aria-hidden="true" /></>
      : <div className="nm-transition-daybreak" aria-hidden="true"><div className="nm-daybreak-rays" /><div className="nm-daybreak-orbit" /><div className="nm-daybreak-sun" /><div className="nm-daybreak-horizon" /><div className="nm-daybreak-grid" /></div>}
    <div className="nm-transition-copy" role="status" aria-live="polite"><span className="nm-transition-mark" aria-hidden="true"><BrandMark size={48} /></span><strong>{t('marketing.brand')}</strong><p>{t(night ? 'night.transition.night' : 'night.transition.day')}</p><small>{t('night.transition.caption')}</small><span className="nm-transition-progress" aria-hidden="true"><i /></span></div>
    <button type="button" className="nm-transition-skip" onClick={onSkip} autoFocus aria-label={t('night.transition.skip')}><X size={17} aria-hidden="true" /></button>
  </div>;
}
