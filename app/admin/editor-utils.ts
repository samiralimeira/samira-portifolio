export const MAX_BYTES = 3 * 1024 * 1024;
export const MAX_PENDING = 100;
export function reorder<T>(items: readonly T[], from: number, to: number): T[] {
  const next = [...items];
  if (!Number.isInteger(from) || !Number.isInteger(to) || from < 0 || to < 0 || from >= next.length || to >= next.length || from === to) return next;
  const [item] = next.splice(from, 1);
  next.splice(to, 0, item);
  return next;
}
export function fileProblem(file: {name:string;size:number;type:string}): string | null {
  if (!file.size) return 'arquivo vazio';
  if (file.size > MAX_BYTES) return 'excede 3 MB';
  if (!['image/png','image/jpeg','image/webp'].includes(file.type) && !(file.type==='' && /\.(png|jpe?g|webp)$/i.test(file.name))) return 'formato não aceito (PNG, JPG ou WebP)';
  return null;
}
