import { ArrowUpRight, BookOpen, FileText, Lightbulb, MessageSquare, Network, ShieldCheck } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import BrandMark from '@/components/BrandMark';

// SVG paths share coordinates with the CSS nodes; mobile gets its own vertical layout.
const desktopPaths = ['M115 85H260Q320 85 360 125L500 160', 'M115 235H260Q320 235 360 195L500 160', 'M285 55Q380 55 410 110L500 160', 'M285 265Q380 265 410 210L500 160', 'M500 160H595Q630 160 655 115L700 95H800', 'M500 160H595Q630 160 655 205L700 225H800'];
const mobilePaths = ['M45 43V85Q45 125 105 135L180 185', 'M135 43V110L180 185', 'M225 43V110L180 185', 'M315 43V85Q315 125 255 135L180 185', 'M180 185V245Q180 265 90 280V320', 'M180 185V245Q180 265 270 280V320'];

export default function NightConnectionStage() {
  const { t } = useTranslation();
  const sources = t('night.sources', { returnObjects: true }) as string[];
  const outputs = t('night.outputs', { returnObjects: true }) as { title: string; text: string }[];
  return <div className="nm-stage" role="img" aria-label={t('night.stageAria')}>
    <div className="nm-stage-floor" aria-hidden="true" />
    {[desktopPaths, mobilePaths].map((paths, layout) => <svg className={`nm-beams nm-beams-${layout}`} key={layout} viewBox={layout === 0 ? '0 0 1000 320' : '0 0 360 420'} preserveAspectRatio="none" fill="none" aria-hidden="true"><g>{paths.map((d, i) => <path key={i} d={d} className="nm-beam-track" />)}</g><g>{paths.map((d, i) => <path key={i} d={d} pathLength="100" className={`nm-beam ${i < 4 ? 'nm-beam-in' : 'nm-beam-out'}`} />)}</g></svg>)}
    <div className="nm-sources">{sources.map((label, i) => {
      const Icon = [FileText, MessageSquare, BookOpen, Lightbulb][i];
      return <div className={`nm-source nm-source-${i}`} key={label}><span><Icon size={21} strokeWidth={1.35} aria-hidden="true" /></span><small>{label}</small></div>;
    })}</div>
    <div className="nm-core"><div className="nm-core-orbits" aria-hidden="true"><i /><i /><i /></div><div className="nm-core-mark"><BrandMark size={65} /></div><strong>{t('marketing.brand')}</strong><span>{t('night.coreLabel')}</span></div>
    <div className="nm-outputs">{outputs.map((item, i) => <div className={`nm-output nm-output-${i}`} key={item.title}><span className="nm-output-icon" aria-hidden="true">{i === 0 ? <Network size={17} /> : <ShieldCheck size={17} />}</span><div><strong>{item.title}</strong><span>{item.text}</span></div><ArrowUpRight size={13} aria-hidden="true" /></div>)}</div>
  </div>;
}
