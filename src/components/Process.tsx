import { useTranslation } from 'react-i18next';

export default function Process() {
  const { t } = useTranslation();
  const steps = [
    { key: 'step1', accent: false },
    { key: 'step2', accent: false },
    { key: 'step3', accent: false },
    { key: 'step4', accent: true },
  ];

  return (
    <section id="process" className="grid grid-cols-1 md:grid-cols-4 border-b border-ink">
      {steps.map((s, i) => (
        <div
          key={s.key}
          className={`p-7 ${i < 3 ? 'border-r border-ink' : ''} min-h-[220px] flex flex-col justify-between ${s.accent ? 'bg-accent text-white' : ''}`}
        >
          <div className={`label ${s.accent ? '!text-white/70' : ''}`}>
            {t(`process.${s.key}.label`)}
          </div>
          <div>
            <h3 className="font-sans font-normal text-[22px] tracking-[-0.01em] mt-3">
              {t(`process.${s.key}.title`)}
            </h3>
            <p className={`text-[12.5px] mt-3 max-w-[34ch] ${s.accent ? 'text-white' : 'text-ink'}`}>
              {t(`process.${s.key}.text`)}
            </p>
          </div>
        </div>
      ))}
    </section>
  );
}
