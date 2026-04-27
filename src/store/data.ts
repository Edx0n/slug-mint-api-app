import { SlugEntry } from '../types/slug';
export const slugs: Map<string, SlugEntry> = new Map([
  ['1', { id: '1', original: 'Hello World', slug: 'hello-world', createdAt: new Date().toISOString() }],
  ['2', { id: '2', original: 'SEO Friendly Slug!', slug: 'seo-friendly-slug', createdAt: new Date().toISOString() }],
  ['3', { id: '3', original: 'Testing 123', slug: 'testing-123', createdAt: new Date().toISOString() }]
]);