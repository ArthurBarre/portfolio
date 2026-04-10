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
          <div className="flex items-start justify-between">
            <div>
              <div className="font-mono text-[11px] tracking-[0.08em]">[ FIG. A ]</div>
              <div className="label mt-1">{t('hero.specimen')}</div>
            </div>
            <div className="font-mono text-[9px] text-muted tracking-[0.06em] text-right">
              800×800 — JPG<br />MARSEILLE, FR
            </div>
          </div>
          <motion.div
            className="relative mt-4 border border-ink overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.3 }}
          >
            <img
              src="/photo-arthur.jpg"
              alt="Arthur Barré"
              className="w-full h-auto block grayscale"
            />
            <div className="absolute bottom-0 left-0 right-0 px-3 py-2 flex justify-between font-mono text-[9px] tracking-[0.06em] text-white/70 bg-gradient-to-t from-black/60 to-transparent">
              <span>ARTHUR BARRÉ</span>
              <span className="text-accent">● REC</span>
            </div>
          </motion.div>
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
