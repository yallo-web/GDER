import test from 'node:test';
import assert from 'node:assert/strict';
import { filterProjectFiles, computeProjectStats, formatBytes, type ProjectFileEntry } from './projectHelpers';

const sampleFiles: ProjectFileEntry[] = [
  { path: 'src/platformer/PlatformerSave.cpp', category: 'Platformer Save', sizeBytes: 4200, lines: 180, binary: false, content: '' },
  { path: 'src/save/LocalSave.cpp', category: 'Local Save & Backup', sizeBytes: 8400, lines: 320, binary: false, content: '' },
  { path: '.github/workflows/build.yml', category: 'CI / GitHub Actions', sizeBytes: 1200, lines: 50, binary: false, content: '' }
];

test('filterProjectFiles filters by search query and category', () => {
  const res1 = filterProjectFiles(sampleFiles, 'platformer', 'All');
  assert.equal(res1.length, 1);
  assert.equal(res1[0].path, 'src/platformer/PlatformerSave.cpp');

  const res2 = filterProjectFiles(sampleFiles, '', 'Local Save & Backup');
  assert.equal(res2.length, 1);
  assert.equal(res2[0].path, 'src/save/LocalSave.cpp');
});

test('computeProjectStats totals files, lines, bytes and categories', () => {
  const stats = computeProjectStats(sampleFiles);
  assert.equal(stats.totalFiles, 3);
  assert.equal(stats.totalLines, 550);
  assert.equal(stats.totalBytes, 13800);
  assert.equal(stats.categories[0], 'All');
  assert.equal(stats.categories.length, 4);
});

test('formatBytes formats byte sizes cleanly', () => {
  assert.equal(formatBytes(512), '512 B');
  assert.equal(formatBytes(2048), '2.0 KB');
});
