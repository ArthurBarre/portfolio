import { useTranslation } from 'react-i18next';

export default function Nav() {
  const { t, i18n } = useTranslation();
  const toggleLang = () => i18n.changeLanguage(i18n.language === 'fr' ? 'en' : 'fr');

  return (
    <nav className="grid grid-cols-2 md:grid-cols-6 border-b border-ink font-mono text-[11px] tracking-[0.06em] uppercase">
      <a href="#top" className="md:col-span-2 px-4 py-[18px] border-r border-ink font-bold text-[13px]">
        {t('nav.brand')}
      </a>
      <a href="#about"   className="px-4 py-[18px] border-r border-ink hover:bg-ink hover:text-bg">[01] {t('nav.about')}</a>
      <a href="#work"    className="px-4 py-[18px] border-r border-ink hover:bg-ink hover:text-bg">[02] {t('nav.work')}</a>
      <a href="#process" className="px-4 py-[18px] border-r border-ink hover:bg-ink hover:text-bg">[03] {t('nav.process')}</a>
      <button onClick={toggleLang} className="px-4 py-[18px] hover:bg-ink hover:text-bg text-left font-mono uppercase">
        {i18n.language === 'fr' ? 'FR / EN' : 'EN / FR'}
      </button>
    </nav>
  );
}
