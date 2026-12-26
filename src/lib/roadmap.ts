import { getCollection } from 'astro:content';
export const columns = [
  { id: 'planned', label: 'Planned' },
  { id: 'in-progress', label: 'In progress' },
  { id: 'validation', label: 'Validation' },
  { id: 'completed', label: 'Completed' },
] as const;
export async function publishedRoadmap() {
  const entries = await getCollection('roadmap');
  const byId = new Map(entries.map(entry => [entry.id, entry] as const));
  const visiting = new Set<string>();
  const visited = new Set<string>();
  function visit(id: string) {
    if (visiting.has(id)) throw new Error('Roadmap dependency cycle at ' + id);
    if (visited.has(id)) return;
    const entry = byId.get(id);
    if (!entry) throw new Error('Unknown roadmap dependency: ' + id);
    if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id)) throw new Error('Invalid roadmap task ID: ' + id);
    visiting.add(id);
    for (const dependency of entry.data.dependencies) visit(dependency);
    visiting.delete(id);
    visited.add(id);
  }
  for (const entry of entries) visit(entry.id);
  const priority = { high: 0, medium: 1, low: 2, unassigned: 3 };
  return entries.filter(entry => !entry.data.draft).sort((a, b) =>
    priority[a.data.priority] - priority[b.data.priority] ||
    a.data.title.localeCompare(b.data.title) || a.id.localeCompare(b.id)
  );
}
