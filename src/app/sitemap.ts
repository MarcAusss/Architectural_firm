import type { MetadataRoute } from 'next';
import { journalPosts, projects } from './data/site';
import { getSiteUrl } from './lib/site-url';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = getSiteUrl();
  const routes = ['', '/About', '/Projects', '/Services', '/Blog', '/Contact', '/Privacy', '/Terms'];
  const pages = routes.map((route) => ({ url: `${baseUrl}${route}`, lastModified: new Date(), changeFrequency: route === '' ? 'monthly' as const : 'yearly' as const, priority: route === '' ? 1 : 0.7 }));
  const projectPages = projects.map((project) => ({ url: `${baseUrl}/Projects/${project.slug}`, lastModified: new Date(), changeFrequency: 'yearly' as const, priority: 0.8 }));
  const journalPages = journalPosts.map((post) => ({ url: `${baseUrl}/Blog/${post.slug}`, lastModified: new Date(post.date), changeFrequency: 'yearly' as const, priority: 0.6 }));
  return [...pages, ...projectPages, ...journalPages];
}
