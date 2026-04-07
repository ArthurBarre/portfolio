export interface Project {
  id: string;
  slug: string;
  title: string;
  year: number;
  role: string;
  description: string;
  description_fr: string | null;
  url: string | null;
  stack: string[];
  cover_image: string | null;
  position: number;
  published: boolean;
  created_at: string;
  updated_at: string;
}

export type ProjectInput = Omit<Project, 'id' | 'created_at' | 'updated_at'>;
