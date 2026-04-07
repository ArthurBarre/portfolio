import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';

export default function Hero({ projectCount }: { projectCount: number }) {
  const { t } = useTranslation();

  return (
    <section id="top" className="grid grid-cols-1 md:grid-cols-12 border-b border-ink">
      <div className="md:col-span-7 border-r border-ink flex flex-col">
        <div className="px-8 py-12">
          <div className="label">{t('hero.label')}</div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="font-sans font-light leading-[0.92] tracking-tightest mt-5"
            style={{ fontSize: 'clamp(48px, 7.5vw, 118px)' }}
          >
            {t('hero.title1')}<br />
            {t('hero.title2')}<br />
            <em className="not-italic font-light italic text-accent">{t('hero.title3')}</em> {t('hero.title4')}<br />
            {t('hero.title5')}
          </motion.h1>
        </div>
        <div className="border-t border-ink px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-4 font-mono text-[11px] uppercase tracking-[0.06em] mt-auto">
          <div><div className="text-muted mb-1">{t('hero.role')}</div>{t('hero.roleValue')}</div>
          <div><div className="text-muted mb-1">{t('hero.years')}</div>{t('hero.yearsValue')}</div>
          <div><div className="text-muted mb-1">{t('hero.focus')}</div>{t('hero.focusValue')}</div>
          <div><div className="text-muted mb-1">{t('hero.based')}</div><span className="text-accent">{t('hero.basedValue')}</span></div>
        </div>
      </div>

      <div className="md:col-span-5 flex flex-col">
        <div className="border-b border-ink p-6 flex flex-col justify-between flex-1">
          <div>
            <div className="font-mono text-[11px] tracking-[0.08em]">[ FIG. A ]</div>
            <div className="label mt-1">{t('hero.specimen')}</div>
          </div>
          <svg viewBox="0 0 300 180" fill="none" stroke="#0A0A0A" strokeWidth="1.2" className="w-full h-auto mt-4">
            <rect x="10" y="10" width="280" height="160" />
            <circle cx="150" cy="90" r="60" />
            <motion.circle
              cx="150" cy="90" r="38" stroke="#FF4D00" strokeWidth="1.6"
              initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.5, delay: 0.4 }}
            />
            <circle cx="150" cy="90" r="6" fill="#FF4D00" stroke="none" />
            <line x1="10" y1="10" x2="290" y2="170" />
            <line x1="290" y1="10" x2="10" y2="170" />
            <text x="14" y="24" fontFamily="JetBrains Mono" fontSize="8">A</text>
            <text x="282" y="168" fontFamily="JetBrains Mono" fontSize="8" textAnchor="end">B</text>
          </svg>
        </div>
        <div className="border-b border-ink p-6 flex flex-col justify-between flex-1">
          <div className="font-mono text-[11px] tracking-[0.08em]">{t('hero.counter')}</div>
          <div>
            <div className="font-sans text-[32px] font-light tracking-[-0.02em] mt-6">
              <span className="text-accent">{String(projectCount).padStart(2, '0')}</span>
            </div>
            <div className="label mt-1">{t('hero.selected')}</div>
          </div>
        </div>
        <div className="p-6 flex flex-col justify-between flex-1">
          <div className="font-mono text-[11px] tracking-[0.08em]">{t('hero.counter')}</div>
          <div>
            <div className="font-sans text-[32px] font-light tracking-[-0.02em] mt-6">2 STACKS</div>
            <div className="label mt-1">{t('hero.stacks')}</div>
          </div>
        </div>
      </div>
    </section>
  );
}
