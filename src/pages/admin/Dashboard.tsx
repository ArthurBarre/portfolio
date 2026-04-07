import { Link } from 'react-router-dom';
import { useProjects } from '@/hooks/useProjects';
import { useAuth } from '@/hooks/useAuth';

export default function Dashboard() {
  const { projects, loading, deleteProject } = useProjects({ onlyPublished: false });
  const { signOut } = useAuth();

  const onDelete = async (id: string) => {
    if (!confirm('Delete this project?')) return;
    await deleteProject(id);
  };

  return (
    <div className="frame">
      <div className="grid grid-cols-2 md:grid-cols-4 border-b border-ink font-mono text-[11px] uppercase tracking-[0.06em]">
        <div className="px-4 py-4 border-r border-ink font-bold">[ ADMIN ] — DASHBOARD</div>
        <Link to="/admin/projects/new" className="px-4 py-4 border-r border-ink hover:bg-ink hover:text-bg">+ NEW PROJECT</Link>
        <Link to="/" className="px-4 py-4 border-r border-ink hover:bg-ink hover:text-bg">↩ VIEW SITE</Link>
        <button onClick={signOut} className="px-4 py-4 hover:bg-ink hover:text-bg text-left">SIGN OUT</button>
      </div>

      {loading && <div className="p-8 font-mono text-xs uppercase text-muted">Loading…</div>}

      {!loading && projects.length === 0 && (
        <div className="p-8 font-mono text-xs uppercase text-muted">No projects yet.</div>
      )}

      {projects.map((p, i) => (
        <div key={p.id} className="grid grid-cols-1 md:grid-cols-[60px_1fr_120px_120px_180px] border-b border-ink items-center">
          <div className="px-4 py-5 border-r border-ink font-mono text-sm">{String(i + 1).padStart(2, '0')}</div>
          <div className="px-4 py-5 border-r border-ink">
            <div className="font-sans text-lg">{p.title}</div>
            <div className="font-mono text-[10px] uppercase text-muted mt-1">{p.slug} · {p.year}</div>
          </div>
          <div className="px-4 py-5 border-r border-ink font-mono text-[10px] uppercase">
            {p.published ? <span className="text-accent">● PUBLISHED</span> : <span className="text-muted">○ DRAFT</span>}
          </div>
          <div className="px-4 py-5 border-r border-ink font-mono text-[10px] uppercase">POS · {p.position}</div>
          <div className="px-4 py-5 flex gap-3 font-mono text-[11px] uppercase">
            <Link to={`/admin/projects/${p.id}`} className="border border-ink px-3 py-1 hover:bg-ink hover:text-bg">EDIT</Link>
            <button onClick={() => onDelete(p.id)} className="border border-accent text-accent px-3 py-1 hover:bg-accent hover:text-white">DELETE</button>
          </div>
        </div>
      ))}
    </div>
  );
}
