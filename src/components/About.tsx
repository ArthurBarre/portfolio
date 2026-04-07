import { useTranslation } from 'react-i18next';

const STACK = [
  { name: 'REACT', highlight: true },
  { name: 'NODE.JS', highlight: true },
  { name: 'TYPESCRIPT' },
  { name: 'NESTJS' },
  { name: 'VITE' },
  { name: 'POSTGRES' },
  { name: 'TAILWIND' },
  { name: 'SUPABASE' },
  { name: 'FRAMER MOTION' },
  { name: 'DOCKER' },
  { name: 'WEBFLOW' },
  { name: 'VPS / LINUX' },
];

export default function About() {
  const { t } = useTranslation();
  return (
    <section id="about" className="grid grid-cols-1 md:grid-cols-12 border-b border-ink">
      <div className="md:col-span-3 p-8 border-r border-ink">
        <div className="label">{t('about.label')}</div>
        <h2 className="font-sans font-normal text-2xl tracking-[-0.01em] mt-4 leading-tight">
          {t('about.title')}
        </h2>
      </div>
      <div className="md:col-span-4 p-8 border-r border-ink">
        <div className="label">{t('about.profile')}</div>
        <p className="mt-4 max-w-[46ch] text-ink">{t('about.p1')}</p>
        <p className="mt-4 max-w-[46ch] text-ink">{t('about.p2')}</p>
      </div>
      <div className="md:col-span-5 p-8">
        <div className="label">{t('about.stack')}</div>
        <div className="grid grid-cols-2 mt-5 border-t border-ink">
          {STACK.map((s, i) => (
            <div
              key={s.name}
              className={`border-b border-ink ${i % 2 === 0 ? 'border-r' : ''} px-4 py-3 font-mono text-[11px] uppercase tracking-[0.04em] flex items-center gap-2`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${s.highlight ? 'bg-accent' : 'bg-ink'}`} />
              {s.name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
