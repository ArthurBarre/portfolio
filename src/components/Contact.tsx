import { useTranslation } from 'react-i18next';

export default function Contact() {
  const { t } = useTranslation();

  return (
    <section id="contact" className="grid grid-cols-1 md:grid-cols-12 border-b border-ink">
      <div className="md:col-span-7 px-8 py-14 border-r border-ink">
        <div className="label">{t('contact.label')}</div>
        <h2
          className="font-sans font-light leading-[0.95] tracking-[-0.03em] mt-4"
          style={{ fontSize: 'clamp(40px, 6vw, 88px)' }}
        >
          {t('contact.title1')} <em className="italic text-accent">{t('contact.title2')}</em><br />
          {t('contact.title3')}<br />
          {t('contact.title4')}
        </h2>
      </div>
      <div className="md:col-span-5 flex flex-col">
        <a href="mailto:arthurbarre.js@gmail.com" className="row-link px-6 py-6 border-b border-ink font-mono text-xs uppercase tracking-[0.06em] flex justify-between items-center">
          <span>{t('contact.email')}</span><span>ARTHURBARRE.JS@GMAIL.COM ↗</span>
        </a>
        <a href="https://github.com/arthurbarre" target="_blank" rel="noopener" className="row-link px-6 py-6 border-b border-ink font-mono text-xs uppercase tracking-[0.06em] flex justify-between items-center">
          <span>{t('contact.github')}</span><span>@ARTHURBARRE ↗</span>
        </a>
        <a href="https://linkedin.com" target="_blank" rel="noopener" className="row-link px-6 py-6 font-mono text-xs uppercase tracking-[0.06em] flex justify-between items-center">
          <span>{t('contact.linkedin')}</span><span>/IN/ARTHUR-BARRÉ ↗</span>
        </a>
      </div>
    </section>
  );
}
