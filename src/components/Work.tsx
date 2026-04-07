import { useTranslation } from 'react-i18next';
import type { Project } from '@/types/project';

export default function Work({ projects, loading }: { projects: Project[]; loading: boolean }) {
  const { t, i18n } = useTranslation();

  return (
    <section id="work">
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-ink font-mono text-[10px] uppercase tracking-[0.08em] text-muted">
        <div className="px-4 py-[18px] border-r border-ink">{t('work.label')}</div>
        <div className="px-4 py-[18px] border-r border-ink">{t('work.range')}</div>
        <div className="px-4 py-[18px] border-r border-ink">{t('work.count', { n: String(projects.length).padStart(2, '0') })}</div>
        <div className="px-4 py-[18px] text-right">{t('work.scroll')}</div>
      </div>

      {loading && (
        <div className="px-4 py-12 text-center font-mono text-[11px] uppercase text-muted border-b border-ink">
          Loading…
        </div>
      )}

      {!loading && projects.length === 0 && (
        <div className="px-4 py-12 text-center font-mono text-[11px] uppercase text-muted border-b border-ink">
          No projects yet — add one in /admin
        </div>
      )}

      {projects.map((p, i) => {
        const desc = i18n.language === 'fr' && p.description_fr ? p.description_fr : p.description;
        return (
          <a
            key={p.id}
            href={p.url ?? '#'}
            target="_blank"
            rel="noopener noreferrer"
            className="row-link grid grid-cols-1 md:grid-cols-[80px_1fr_1.2fr_1fr_220px_80px] border-b border-ink"
          >
            <div className="px-4 py-6 border-r border-ink flex items-center font-mono text-sm">
              {String(i + 1).padStart(2, '0')}
            </div>
            <div className="px-4 py-6 border-r border-ink flex items-center font-sans text-[22px] tracking-[-0.01em]">
              {p.title}
            </div>
            <div className="px-4 py-6 border-r border-ink flex items-center text-[13px] max-w-[36ch]">
              {desc}
            </div>
            <div className="px-4 py-6 border-r border-ink flex items-center flex-wrap gap-1.5">
              {p.stack.map((s) => (
                <span key={s} className="border border-current rounded-full px-2 py-0.5 font-mono text-[10px] uppercase tracking-[0.04em]">
                  {s}
                </span>
              ))}
            </div>
            <div className="px-4 py-6 border-r border-ink flex items-center font-mono text-[11px] uppercase">
              {p.role.toUpperCase()} · {p.year}
            </div>
            <div className="px-4 py-6 flex items-center justify-end">
              <span className="w-[22px] h-[22px] rounded-full border border-current inline-flex items-center justify-center text-xs">
                ↗
              </span>
            </div>
          </a>
        );
      })}
    </section>
  );
}
