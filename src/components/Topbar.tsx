import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function Topbar() {
  const { t } = useTranslation();
  const [time, setTime] = useState('—:—:—');

  useEffect(() => {
    const tick = () => {
      const d = new Date();
      const fmt = (n: number) => String(n).padStart(2, '0');
      setTime(`${fmt(d.getHours())}:${fmt(d.getMinutes())}:${fmt(d.getSeconds())} CET`);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 border-b border-ink font-mono text-[10px] tracking-[0.08em] uppercase">
      <div className="px-4 py-3 border-r border-ink flex justify-between gap-3">
        <span className="flex items-center">
          <span className="w-2 h-2 rounded-full bg-accent accent-pulse mr-2 inline-block" />
          {t('topbar.available')}
        </span>
        <span>{t('topbar.quarter')}</span>
      </div>
      <div className="px-4 py-3 border-r border-ink flex justify-between gap-3">
        <span>{t('topbar.basedIn')}</span>
        <span>{t('topbar.location')}</span>
      </div>
      <div className="px-4 py-3 border-r border-ink flex justify-between gap-3">
        <span>{t('topbar.localTime')}</span>
        <span>{time}</span>
      </div>
      <div className="px-4 py-3 flex justify-between gap-3">
        <span>{t('topbar.build')}</span>
        <span>{t('topbar.buildVersion')}</span>
      </div>
    </div>
  );
}
