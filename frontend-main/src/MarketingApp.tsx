import { lazy, Suspense } from 'react';
import { useTranslation } from 'react-i18next';
import BoldMarketing from '@/components/home/BoldMarketing';
import ButtonHoverLight from '@/components/ButtonHoverLight';

const OaShowcasePage = lazy(() => import('@/components/showcase/OaShowcasePage'));

export default function MarketingApp() {
  const { t } = useTranslation();
  if (window.location.pathname.replace(/\/$/, '') === '/showcase') {
    return <><ButtonHoverLight /><Suspense fallback={<div className="og-route-loading" role="status">{t('showcase.loading')}</div>}><OaShowcasePage /></Suspense></>;
  }
  return <><ButtonHoverLight /><BoldMarketing /></>;
}
