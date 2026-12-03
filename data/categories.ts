import { projects, type Project } from './portfolio';

// Curadoria das imagens atualmente cadastradas em Vida real.
// Para adicionar uma categoria nova, cadastre um projeto em portfolio.ts.
const groups = [
  { slug: 'fotojornalismo', title: 'Fotojornalismo', files: ['01.png','02.png','03.png','04.png','12.jpg','25.png'] },
  { slug: 'documental', title: 'Documental', files: ['06.png','19.png','20.png','21.png','22.png','23.png','24.png'] },
  { slug: 'casamentos', title: 'Casamentos', files: ['03.jpg','07.jpg','09.jpg','10.jpg','15.png','16.png','17.png','18.png'] },
  { slug: 'esportes', title: 'Esportes', files: ['Samira Limeira - Portifólio de fotografia (20).png'] },
];
const filename = (src: string) => decodeURIComponent(src.split('/').pop() || '');
const curated = projects.flatMap((project): Project[] => {
  if (project.slug !== 'vida-real') return [project];
  const used = new Set<string>();
  const split = groups.map(group => {
    const photos = project.photos.filter(photo => group.files.includes(filename(photo.src)));
    photos.forEach(photo => used.add(photo.src));
    return { slug: group.slug, title: group.title, category: group.title, photos };
  }).filter(group => group.photos.length > 0);
  const remaining = project.photos.filter(photo => !used.has(photo.src));
  return [...split, ...(remaining.length ? [{ ...project, photos: remaining }] : [])];
});
// Agrupa projetos que compartilham a mesma categoria, sem duplicar fotografias.
const byCategory = new Map<string, Project>();
for (const project of curated) {
  if (!project.photos.length) continue;
  const existing = byCategory.get(project.category);
  if (existing) {
    const known = new Set(existing.photos.map(photo => photo.src));
    for (const photo of project.photos) if (!known.has(photo.src)) { existing.photos.push(photo); known.add(photo.src); }
  } else {
    byCategory.set(project.category, { slug: project.slug, title: project.category, category: project.category, photos: [...project.photos] });
  }
}
export const categories = [...byCategory.values()];
