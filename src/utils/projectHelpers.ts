export interface ProjectFileEntry {
  path: string;
  category: string;
  sizeBytes: number;
  lines: number;
  binary: boolean;
  content: string;
}

export interface ProjectStats {
  totalFiles: number;
  totalLines: number;
  totalBytes: number;
  categories: string[];
}

export function filterProjectFiles(
  files: ProjectFileEntry[],
  query: string,
  selectedCategory: string
): ProjectFileEntry[] {
  const q = query.trim().toLowerCase();
  return files.filter((f) => {
    if (selectedCategory !== 'All' && f.category !== selectedCategory) {
      return false;
    }
    if (!q) return true;
    return f.path.toLowerCase().includes(q) || f.category.toLowerCase().includes(q);
  });
}

export function computeProjectStats(files: ProjectFileEntry[]): ProjectStats {
  const catSet = new Set<string>();
  let totalLines = 0;
  let totalBytes = 0;
  for (const f of files) {
    catSet.add(f.category);
    totalLines += f.lines;
    totalBytes += f.sizeBytes;
  }
  return {
    totalFiles: files.length,
    totalLines,
    totalBytes,
    categories: ['All', ...Array.from(catSet)],
  };
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 1024) return `${kb.toFixed(1)} KB`;
  return `${(kb / 1024).toFixed(2)} MB`;
}
