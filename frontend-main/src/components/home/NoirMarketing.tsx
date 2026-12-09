import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, ChevronUp, Fingerprint, LockKeyhole, MessageSquare, Pause, Play, ShieldCheck, Sparkles, Workflow } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import ThemeToggle from '@/components/ThemeToggle';
import BrandMark from '@/components/BrandMark';
import InspiraCardSpotlight from '@/components/inspira/InspiraCardSpotlight';
import InspiraBorderBeam from '@/components/inspira/InspiraBorderBeam';
import InspiraLiquidGlass from '@/components/inspira/InspiraLiquidGlass';
import { InspiraTextHighlight, InspiraTypewriterText } from '@/components/inspira/InspiraTextEffects';
import NightConnectionStage from './NightConnectionStage';
import GlobalCollaboration from './GlobalCollaboration';
import OaStories from './OaStories';
import useNightScrollReveal from './useNightScrollReveal';
import './noir-marketing.css';

interface WorkflowCopy { title: string; subtitle: string; description: string; prompt: string; steps: string[] }
interface Principle { title: string; body: string }

export default function NoirMarketing({ onSwitch }: { onSwitch: () => void }) {
  const { t } = useTranslation();
  const root = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [active, setActive] = useState(0);
  useNightScrollReveal(root, paused);
  const nav = t('night.nav', { returnObjects: true }) as string[];
  const workflows = t('architecture.workflows', { returnObjects: true }) as WorkflowCopy[];
  const principles = t('architecture.trust', { returnObjects: true }) as Principle[];
  const capabilities = t('night.capabilities', { returnObjects: true }) as { title: string; body: string; label: string }[];
  const scene = workflows[active];
  const enter = () => { window.location.href = import.meta.env.VITE_OA_URL || `http://${window.location.hostname}:3001/oa/`; };

  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      entry.target.classList.toggle('nm-in-view', entry.isIntersecting);
    }), { rootMargin: '80px' });
    node.querySelectorAll('[data-nm-motion]').forEach(element => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  const cta = (secondary = false) => (
    <button type="button" className={`nm-button ${secondary ? 'nm-button-secondary' : ''}`} onClick={enter}>
      <span>{t('architecture.enter')}</span><ArrowUpRight size={17} aria-hidden="true" />
    </button>
  );

  return <div ref={root} className={`nm-site ${paused ? 'nm-paused' : ''}`}>
    <header className="nm-header">
      <InspiraLiquidGlass />
      <a href="#home" className="nm-brand" aria-label={t('marketing.brand')}><span className="nm-brand-mark" aria-hidden="true"><BrandMark size={30} /></span><strong>{t('marketing.brand')}</strong></a>
      <nav aria-label={t('night.navigation')}>{['vision', 'work', 'trust'].map((id, i) => <a href={`#${id}`} key={id}>{nav[i]}</a>)}<a href="/showcase">{t('showcase.nav')}</a></nav>
      <div className="nm-header-actions"><ThemeToggle theme="night" onChange={onSwitch} /><LanguageSwitcher />{cta(true)}</div>
    </header>
    <main>
      <section id="home" className="nm-hero" data-nm-motion>
        <div className="nm-stars" aria-hidden="true" />
        <div className="nm-lamp" aria-hidden="true"><i /><i /></div>
        <div className="nm-hero-copy">
          <a className="nm-announcement" href="#work"><span><Sparkles size={12} aria-hidden="true" />{t('night.badge')}</span>{t('night.announcement')}<ArrowRight size={13} aria-hidden="true" /></a>
          <h1>{(t('night.title', { returnObjects: true }) as string[]).map((line, index) => <span key={line}>{index === 1 ? <InspiraTextHighlight text={line} /> : line}</span>)}</h1>
          <p className="nm-introduction"><InspiraTypewriterText text={t('night.introduction')} paused={paused} /></p>
          <div className="nm-hero-actions">{cta()}<a className="nm-tour" href="#work"><span className="nm-play"><Play size={11} fill="currentColor" aria-hidden="true" /></span>{t('night.tour')}</a></div>
        </div>
        <NightConnectionStage />
        <div className="nm-hero-foot"><span><ShieldCheck size={14} aria-hidden="true" />{t('night.heroNote')}</span><button type="button" className="nm-motion-toggle" aria-pressed={paused} aria-label={t(paused ? 'night.resume' : 'night.pause')} onClick={() => setPaused(value => !value)}>{paused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}<span>{t(paused ? 'night.resume' : 'night.pause')}</span></button></div>
      </section>

      <section id="vision" className="nm-section nm-vision">
        <div className="nm-section-heading"><p className="nm-kicker"><span />{t('night.visionLabel')}</p><h2>{t('night.visionTitle')}</h2><p>{t('night.visionBody')}</p></div>
        <div className="nm-capabilities">
          {capabilities.map((item, index) => {
            const Icon = [MessageSquare, Workflow, Fingerprint][index];
            return <article className={`nm-capability nm-capability-${index}`} key={item.title}>
              <InspiraCardSpotlight>
              <div className="nm-capability-art" aria-hidden="true">
                {index === 0 ? <div className="nm-context-art"><span><MessageSquare size={15} /><i /><i /></span><span><Sparkles size={15} /><i /><i /></span><span><MessageSquare size={15} /><i /></span></div>
                  : index === 1 ? <div className="nm-plan-art">{[0, 1, 2].map(i => <span key={i}><i>{i < 2 ? <Check size={11} /> : <span />}</i><b /><small>0{i + 1}</small></span>)}</div>
                  : <div className="nm-access-art"><i /><i /><span><Fingerprint size={45} strokeWidth={1} /></span><b><LockKeyhole size={12} /></b></div>}
              </div>
              <div className="nm-capability-copy"><span className="nm-feature-icon"><Icon size={17} aria-hidden="true" /></span><span className="nm-capability-label">{item.label}</span><h3>{item.title}</h3><p>{item.body}</p></div>
              </InspiraCardSpotlight>
            </article>;
          })}
        </div>
      </section>

      <section id="work" className="nm-section nm-work" data-nm-motion>
        <div className="nm-work-heading"><div><p className="nm-kicker"><span />{t('night.workLabel')}</p><h2>{t('night.workTitle')}</h2></div><p>{t('night.workBody')}</p></div>
        <div className="nm-work-grid">
          <div className="nm-workflows" role="tablist" aria-label={t('architecture.tabsAria')} aria-orientation="vertical">{workflows.map((item, i) => <button type="button" role="tab" id={`nm-tab-${i}`} key={item.title} tabIndex={active === i ? 0 : -1} aria-selected={active === i} aria-controls="nm-work-panel" onClick={() => setActive(i)} onKeyDown={event => {
            let next = i;
            if (event.key === 'ArrowDown') next = (i + 1) % workflows.length;
            else if (event.key === 'ArrowUp') next = (i - 1 + workflows.length) % workflows.length;
            else if (event.key === 'Home') next = 0;
            else if (event.key === 'End') next = workflows.length - 1;
            else return;
            event.preventDefault();
            setActive(next);
            root.current?.querySelector<HTMLButtonElement>(`#nm-tab-${next}`)?.focus();
          }}><span className="nm-tab-icon">{i === 0 ? <MessageSquare size={19} /> : i === 1 ? <Workflow size={19} /> : <ShieldCheck size={19} />}</span><span className="nm-tab-copy"><small>{item.subtitle}</small><strong>{item.title}</strong><span>{item.description}</span></span><ArrowUpRight className="nm-tab-arrow" size={17} aria-hidden="true" /></button>)}</div>
          <div className="nm-work-panel" role="tabpanel" id="nm-work-panel" aria-labelledby={`nm-tab-${active}`} tabIndex={0}>
            <InspiraBorderBeam />
            <div className="nm-panel-top"><span className="nm-window-dots" aria-hidden="true"><i /><i /><i /></span><span>{t('night.workspace')}</span><span className="nm-demo-badge">{t('architecture.demo')}</span></div>
            <div className="nm-plan" key={active}>
              <div className="nm-prompt"><span className="nm-user-avatar" aria-hidden="true"><MessageSquare size={15} /></span><p><InspiraTypewriterText text={scene.prompt} paused={paused} /></p></div>
              <div className="nm-assistant"><span className="nm-brand-mark" aria-hidden="true"><BrandMark size={23} /></span><strong>{t('marketing.brand')}</strong><span>{t('architecture.draft')}</span></div>
              <div className="nm-plan-steps">{scene.steps.map((step, i) => <div className="nm-plan-step" key={step}><span>{i < 2 ? <Check size={13} aria-hidden="true" /> : <span className="nm-review-dot" />}</span><p>{step}</p><small>0{i + 1}</small></div>)}<div className="nm-plan-review"><ShieldCheck size={15} aria-hidden="true" /><span>{t('architecture.review')}</span><LockKeyhole size={13} aria-hidden="true" /></div></div>
            </div>
            <p className="nm-demo-note"><span />{t('architecture.demoNote')}</p>
          </div>
        </div>
      </section>

      <OaStories paused={paused} />
      <GlobalCollaboration paused={paused} onEnter={enter} />

      <section id="trust" className="nm-section nm-trust">
        <div className="nm-section-heading"><p className="nm-kicker"><span />{t('night.trustLabel')}</p><h2>{t('night.trustTitle')}</h2><p>{t('night.trustBody')}</p></div>
        <div className="nm-trust-grid">{principles.map((item, i) => {
          const Icon = [Fingerprint, ShieldCheck, LockKeyhole][i];
          return <article key={item.title}><InspiraCardSpotlight><span className="nm-trust-icon"><Icon size={23} strokeWidth={1.4} aria-hidden="true" /></span><h3>{item.title}</h3><p>{item.body}</p><span className="nm-trust-line" aria-hidden="true" /></InspiraCardSpotlight></article>;
        })}</div>
        <div className="nm-trust-caption"><ShieldCheck size={14} aria-hidden="true" />{t('night.trustNote')}</div>
      </section>

      <section className="nm-finale">
        <div className="nm-final-orbit" aria-hidden="true"><i /><i /><span className="nm-brand-mark"><BrandMark size={38} /></span></div>
        <p className="nm-kicker">{t('night.finaleLabel')}</p><h2>{t('night.finaleTitle')}</h2><p>{t('night.finaleBody')}</p>{cta()}
        <a className="nm-back-top" href="#home">{t('architecture.back')}<ChevronUp size={14} aria-hidden="true" /></a>
      </section>
    </main>
    <footer className="nm-footer"><a className="nm-brand" href="#home"><span className="nm-brand-mark" aria-hidden="true"><BrandMark size={23} /></span><strong>{t('marketing.brand')}</strong></a><span>{t('architecture.footerNote')}</span><span>© {new Date().getFullYear()} {t('marketing.brand')}</span></footer>
  </div>;
}
