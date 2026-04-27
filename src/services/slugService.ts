import { slugs } from '../store/data';
import { SlugEntry } from '../types/slug';

const RESERVED = ['admin', 'api', 'login', 'logout'];

export const generateSlug = (text: string): string => {
  let slug = text.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
  if (RESERVED.includes(slug)) slug = `${slug}-1`;
  const existing = Array.from(slugs.values()).filter(s => s.slug.startsWith(slug));
  if (existing.length > 0) return `${slug}-${existing.length + 1}`;
  return slug;
};

export const slugService = { 
  getAll: () => Array.from(slugs.values()),
  getById: (id: string) => slugs.get(id),
  create: (original: string) => {
    const id = Math.random().toString(36).substring(7);
    const entry: SlugEntry = { id, original, slug: generateSlug(original), createdAt: new Date().toISOString() };
    slugs.set(id, entry);
    return entry;
  },
  update: (id: string, original: string) => {
    if (!slugs.has(id)) return null;
    const entry = { ...slugs.get(id)!, original, slug: generateSlug(original) };
    slugs.set(id, entry);
    return entry;
  },
  delete: (id: string) => slugs.delete(id)
};