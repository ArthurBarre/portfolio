import { useEffect, useState } from 'react';
import { useNavigate, useParams, Link } from 'react-router-dom';
import { supabase } from '@/lib/supabase';
import { useProjects } from '@/hooks/useProjects';
import type { Project, ProjectInput } from '@/types/project';

const empty: ProjectInput = {
  slug: '',
  title: '',
  year: new Date().getFullYear(),
  role: 'Fullstack',
  description: '',
  description_fr: '',
  url: '',
  stack: [],
  cover_image: '',
  position: 0,
  published: true,
};

export default function ProjectForm() {
  const { id } = useParams();
  const isEdit = Boolean(id);
  const nav = useNavigate();
  const { createProject, updateProject, uploadCover } = useProjects({ onlyPublished: false });

  const [form, setForm] = useState<ProjectInput>(empty);
  const [stackInput, setStackInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!isEdit) return;
    (async () => {
      const { data, error } = await supabase.from('projects').select('*').eq('id', id).single();
      if (error) { setErr(error.message); return; }
      const p = data as Project;
      setForm({
        slug: p.slug, title: p.title, year: p.year, role: p.role,
        description: p.description, description_fr: p.description_fr ?? '',
        url: p.url ?? '', stack: p.stack ?? [], cover_image: p.cover_image ?? '',
        position: p.position, published: p.published,
      });
      setStackInput((p.stack ?? []).join(', '));
    })();
  }, [id, isEdit]);

  const set = <K extends keyof ProjectInput>(k: K, v: ProjectInput[K]) =>
    setForm((f) => ({ ...f, [k]: v }));

  const onCover = async (file: File | null) => {
    if (!file) return;
    setUploading(true);
    try {
      const url = await uploadCover(file);
      set('cover_image', url);
    } catch (e: any) { setErr(e.message); }
    finally { setUploading(false); }
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr(null); setBusy(true);
    try {
      const payload: ProjectInput = {
        ...form,
        stack: stackInput.split(',').map((s) => s.trim()).filter(Boolean),
      };
      if (isEdit && id) await updateProject(id, payload);
      else await createProject(payload);
      nav('/admin');
    } catch (e: any) { setErr(e.message); }
    finally { setBusy(false); }
  };

  return (
    <div className="frame">
      <div className="grid grid-cols-2 md:grid-cols-3 border-b border-ink font-mono text-[11px] uppercase tracking-[0.06em]">
        <div className="px-4 py-4 border-r border-ink font-bold">[ ADMIN ] — {isEdit ? 'EDIT' : 'NEW'} PROJECT</div>
        <Link to="/admin" className="px-4 py-4 border-r border-ink hover:bg-ink hover:text-bg">↩ BACK</Link>
        <div className="px-4 py-4">{form.slug || '—'}</div>
      </div>

      <form onSubmit={onSubmit} className="p-8 max-w-3xl">
        {err && <div className="mb-6 font-mono text-[11px] uppercase text-accent border border-accent px-3 py-2">{err}</div>}

        <Field label="TITLE">
          <input required value={form.title} onChange={(e) => set('title', e.target.value)} className="input" />
        </Field>

        <Field label="SLUG (URL identifier)">
          <input required value={form.slug} onChange={(e) => set('slug', e.target.value)} className="input" placeholder="freedge" />
        </Field>

        <div className="grid grid-cols-2 gap-6">
          <Field label="YEAR">
            <input type="number" required value={form.year} onChange={(e) => set('year', Number(e.target.value))} className="input" />
          </Field>
          <Field label="ROLE">
            <input required value={form.role} onChange={(e) => set('role', e.target.value)} className="input" />
          </Field>
        </div>

        <Field label="URL">
          <input type="url" value={form.url ?? ''} onChange={(e) => set('url', e.target.value)} className="input" placeholder="https://" />
        </Field>

        <Field label="DESCRIPTION (EN)">
          <textarea required rows={3} value={form.description} onChange={(e) => set('description', e.target.value)} className="input resize-none" />
        </Field>

        <Field label="DESCRIPTION (FR)">
          <textarea rows={3} value={form.description_fr ?? ''} onChange={(e) => set('description_fr', e.target.value)} className="input resize-none" />
        </Field>

        <Field label="STACK (comma-separated)">
          <input value={stackInput} onChange={(e) => setStackInput(e.target.value)} className="input" placeholder="React, Node, Postgres" />
        </Field>

        <Field label="COVER IMAGE">
          {form.cover_image && (
            <img src={form.cover_image} alt="cover" className="border border-ink mb-3 max-h-40" />
          )}
          <input type="file" accept="image/*" onChange={(e) => onCover(e.target.files?.[0] ?? null)} className="font-mono text-xs" />
          {uploading && <div className="font-mono text-[11px] uppercase text-muted mt-2">Uploading…</div>}
        </Field>

        <div className="grid grid-cols-2 gap-6">
          <Field label="POSITION">
            <input type="number" value={form.position} onChange={(e) => set('position', Number(e.target.value))} className="input" />
          </Field>
          <Field label="PUBLISHED">
            <label className="flex items-center gap-2 mt-2 font-mono text-xs uppercase">
              <input type="checkbox" checked={form.published} onChange={(e) => set('published', e.target.checked)} />
              {form.published ? 'PUBLISHED' : 'DRAFT'}
            </label>
          </Field>
        </div>

        <button type="submit" disabled={busy} className="mt-8 border border-ink px-6 py-3 font-mono text-xs uppercase tracking-[0.06em] hover:bg-ink hover:text-bg disabled:opacity-50">
          {busy ? 'SAVING…' : isEdit ? 'UPDATE PROJECT →' : 'CREATE PROJECT →'}
        </button>
      </form>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="mt-6">
      <div className="label">{label}</div>
      {children}
    </div>
  );
}
