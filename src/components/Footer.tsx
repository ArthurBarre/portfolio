import { useTranslation } from 'react-i18next';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();
  const updated = new Date().toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }).toUpperCase();

  return (
    <footer className="grid grid-cols-2 md:grid-cols-6 font-mono text-[10px] uppercase tracking-[0.06em] text-muted">
      <div className="px-4 py-3 border-r border-ink">© {year}<b className="block text-ink mt-1 text-[11px] font-medium">ARTHUR BARRÉ</b></div>
      <div className="px-4 py-3 border-r border-ink">{t('topbar.build')}<b className="block text-ink mt-1 text-[11px] font-medium">{t('topbar.buildVersion')}</b></div>
      <div className="px-4 py-3 border-r border-ink">{t('footer.stack')}<b className="block text-ink mt-1 text-[11px] font-medium">{t('footer.stackValue')}</b></div>
      <div className="px-4 py-3 border-r border-ink">{t('footer.hosted')}<b className="block text-ink mt-1 text-[11px] font-medium">{t('footer.hostedValue')}</b></div>
      <div className="px-4 py-3 border-r border-ink">{t('footer.updated')}<b className="block text-ink mt-1 text-[11px] font-medium">{updated}</b></div>
      <div className="px-4 py-3 text-right">{t('footer.scrollTop')}<b className="block text-ink mt-1 text-[11px] font-medium"><a href="#top">↑</a></b></div>
    </footer>
  );
}
