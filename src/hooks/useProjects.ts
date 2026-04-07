import { useEffect, useState, useCallback } from 'react';
import { supabase } from '@/lib/supabase';
import type { Project, ProjectInput } from '@/types/project';

export function useProjects(opts: { onlyPublished?: boolean } = { onlyPublished: true }) {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    setError(null);
    let query = supabase.from('projects').select('*').order('position', { ascending: true });
    if (opts.onlyPublished) query = query.eq('published', true);
    const { data, error } = await query;
    if (error) setError(error.message);
    else setProjects((data ?? []) as Project[]);
    setLoading(false);
  }, [opts.onlyPublished]);

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const createProject = async (input: ProjectInput) => {
    const { data, error } = await supabase.from('projects').insert(input).select().single();
    if (error) throw error;
    await fetchProjects();
    return data as Project;
  };

  const updateProject = async (id: string, patch: Partial<ProjectInput>) => {
    const { data, error } = await supabase.from('projects').update(patch).eq('id', id).select().single();
    if (error) throw error;
    await fetchProjects();
    return data as Project;
  };

  const deleteProject = async (id: string) => {
    const { error } = await supabase.from('projects').delete().eq('id', id);
    if (error) throw error;
    await fetchProjects();
  };

  const uploadCover = async (file: File): Promise<string> => {
    const ext = file.name.split('.').pop();
    const filename = `${crypto.randomUUID()}.${ext}`;
    const { error } = await supabase.storage.from('projects').upload(filename, file, {
      cacheControl: '3600',
      upsert: false,
    });
    if (error) throw error;
    const { data } = supabase.storage.from('projects').getPublicUrl(filename);
    return data.publicUrl;
  };

  return { projects, loading, error, refresh: fetchProjects, createProject, updateProject, deleteProject, uploadCover };
}
