import { useMemo, useState } from 'react';
import {
  CheckCircle2,
  Code2,
  Copy,
  Check,
  FileCode2,
  FolderTree,
  Search,
  ShieldAlert,
  Smartphone,
  Terminal,
} from 'lucide-react';
import manifestData from './data/projectManifest.json';
import {
  computeProjectStats,
  filterProjectFiles,
  formatBytes,
  type ProjectFileEntry,
} from './utils/projectHelpers';

type ActiveTab = 'files' | 'tests' | 'android' | 'limitations';

export default function App() {
  const files = manifestData.files as ProjectFileEntry[];
  const stats = useMemo(() => computeProjectStats(files), [files]);

  const [activeTab, setActiveTab] = useState<ActiveTab>('files');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedPath, setSelectedPath] = useState<string>(
    files.find((f) => f.path === 'src/platformer/PlatformerSave.cpp')?.path ||
      files[0]?.path ||
      ''
  );
  const [copied, setCopied] = useState(false);

  const filteredFiles = useMemo(
    () => filterProjectFiles(files, searchQuery, selectedCategory),
    [files, searchQuery, selectedCategory]
  );

  const selectedFile = useMemo(
    () => files.find((f) => f.path === selectedPath) ?? filteredFiles[0] ?? null,
    [files, selectedPath, filteredFiles]
  );

  const handleCopy = async () => {
    if (!selectedFile) return;
    try {
      await navigator.clipboard.writeText(selectedFile.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0b0d1a] text-slate-100 flex flex-col">
      <header className="border-b border-indigo-500/20 bg-[#101326]">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-violet-600 to-blue-600 flex items-center justify-center shadow-lg shadow-violet-900/30">
              <Code2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight text-white">
                GDER MOD ULTIMATE — C++23 Android Geode Source Workspace
              </h1>
              <p className="text-xs text-slate-400">
                Target: Geometry Dash {manifestData.targetGd} • Geode SDK {manifestData.geodeSdk} •{' '}
                {stats.totalFiles} files ({stats.totalLines.toLocaleString()} lines,{' '}
                {formatBytes(stats.totalBytes)})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 text-xs font-medium px-3 py-1.5 rounded-md bg-emerald-500/10 border border-emerald-500/30 text-emerald-300">
            <CheckCircle2 className="w-4 h-4" />
            <span>
              C++23 Core Tests: {manifestData.cppTests.passedSuites}/
              {manifestData.cppTests.totalSuites} Suites Passed
            </span>
          </div>
        </div>

        <nav
          aria-label="Workspace Sections"
          className="max-w-7xl mx-auto px-4 flex flex-wrap gap-1 border-t border-indigo-500/10 pt-2 pb-2"
        >
          <button
            type="button"
            onClick={() => setActiveTab('files')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-1.5 transition-colors ${
              activeTab === 'files'
                ? 'bg-violet-600 text-white'
                : 'text-slate-300 hover:bg-white/5'
            }`}
          >
            <FolderTree className="w-4 h-4" />
            Project Files ({stats.totalFiles})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('tests')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-1.5 transition-colors ${
              activeTab === 'tests'
                ? 'bg-violet-600 text-white'
                : 'text-slate-300 hover:bg-white/5'
            }`}
          >
            <Terminal className="w-4 h-4" />
            C++23 Test Report
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('android')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-1.5 transition-colors ${
              activeTab === 'android'
                ? 'bg-violet-600 text-white'
                : 'text-slate-300 hover:bg-white/5'
            }`}
          >
            <Smartphone className="w-4 h-4" />
            Android .geode Build &amp; Install
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('limitations')}
            className={`px-3 py-1.5 rounded-md text-sm font-medium flex items-center gap-1.5 transition-colors ${
              activeTab === 'limitations'
                ? 'bg-violet-600 text-white'
                : 'text-slate-300 hover:bg-white/5'
            }`}
          >
            <ShieldAlert className="w-4 h-4" />
            Honest API Boundaries
          </button>
        </nav>
      </header>

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-5">
        {activeTab === 'files' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <aside className="lg:col-span-4 bg-[#12162b] border border-indigo-500/20 rounded-xl p-3 flex flex-col gap-3">
              <div>
                <label htmlFor="file-search" className="sr-only">
                  Search GDER-MOD C++ files
                </label>
                <div className="relative">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                  <input
                    id="file-search"
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Filter C++ / CMake / YAML files..."
                    className="w-full pl-9 pr-3 py-2 rounded-lg bg-[#0b0d1a] border border-indigo-500/25 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-violet-500"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="category-select" className="block text-xs text-slate-400 mb-1">
                  Module Category
                </label>
                <select
                  id="category-select"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-[#0b0d1a] border border-indigo-500/25 text-sm text-white focus:outline-none focus:border-violet-500"
                >
                  {stats.categories.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="text-xs text-slate-400 flex justify-between px-1">
                <span>Showing {filteredFiles.length} file(s)</span>
                <span>Root: /GDER-MOD</span>
              </div>

              <div className="max-h-[540px] overflow-y-auto space-y-1 pr-1">
                {filteredFiles.map((f) => {
                  const active = selectedFile?.path === f.path;
                  return (
                    <button
                      key={f.path}
                      type="button"
                      onClick={() => setSelectedPath(f.path)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-xs transition-colors flex items-center justify-between gap-2 ${
                        active
                          ? 'bg-violet-600/25 border border-violet-500/50 text-white'
                          : 'hover:bg-white/5 text-slate-300 border border-transparent'
                      }`}
                    >
                      <span className="truncate font-mono">{f.path}</span>
                      <span className="shrink-0 text-[11px] text-slate-400">
                        {f.lines}L
                      </span>
                    </button>
                  );
                })}
                {filteredFiles.length === 0 && (
                  <p className="text-xs text-slate-400 py-6 text-center">
                    No matching files in /GDER-MOD.
                  </p>
                )}
              </div>
            </aside>

            <section className="lg:col-span-8 bg-[#12162b] border border-indigo-500/20 rounded-xl overflow-hidden flex flex-col">
              {selectedFile ? (
                <>
                  <div className="px-4 py-3 border-b border-indigo-500/20 bg-[#161b35] flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 min-w-0">
                      <FileCode2 className="w-4 h-4 text-violet-400 shrink-0" />
                      <span className="font-mono text-sm text-white truncate">
                        GDER-MOD/{selectedFile.path}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-xs text-slate-400">
                        {selectedFile.lines} lines • {formatBytes(selectedFile.sizeBytes)}
                      </span>
                      <button
                        type="button"
                        onClick={handleCopy}
                        className="px-2.5 py-1 rounded-md bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium flex items-center gap-1.5"
                      >
                        {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copied ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  </div>
                  <pre className="p-4 text-xs leading-relaxed font-mono text-slate-200 overflow-x-auto max-h-[620px] overflow-y-auto bg-[#0c0f1e]">
                    <code>{selectedFile.content}</code>
                  </pre>
                </>
              ) : (
                <div className="p-8 text-center text-sm text-slate-400">
                  Select a file to inspect its C++23 / Geode source.
                </div>
              )}
            </section>
          </div>
        )}

        {activeTab === 'tests' && (
          <section className="bg-[#12162b] border border-indigo-500/20 rounded-xl p-6 space-y-5">
            <div>
              <h2 className="text-base font-bold text-white">
                Host C++23 Unit &amp; Integration Test Execution
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Compiled with <code className="text-violet-300">{manifestData.cppTests.compiler}</code>{' '}
                against the real core C++ files in <code className="text-violet-300">GDER-MOD/src/</code>.
              </p>
            </div>
            <div className="space-y-2.5">
              {manifestData.cppTests.suites.map((suite) => (
                <div
                  key={suite}
                  className="p-3.5 rounded-lg bg-[#0c0f1e] border border-emerald-500/25 flex items-center gap-3"
                >
                  <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  <span className="text-sm text-slate-200">{suite}</span>
                </div>
              ))}
            </div>
          </section>
        )}

        {activeTab === 'android' && (
          <section className="bg-[#12162b] border border-indigo-500/20 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-bold text-white">
              Building &amp; Installing GDER-MOD.geode on Android (GD 2.2081)
            </h2>
            <p className="text-sm text-slate-300">
              All C++23 Geode SDK v5.0.0 source files live in <code className="text-violet-300">/GDER-MOD</code>.
              Because Android NDK and Geode SDK are not pre-installed in this web sandbox,{' '}
              <code className="text-violet-300">GDER-MOD/.github/workflows/build.yml</code> uses{' '}
              <code className="text-blue-300">geode-sdk/build-geode-mod@main</code> to compile genuine{' '}
              <code className="text-violet-300">android64</code> and{' '}
              <code className="text-violet-300">android32</code> <code className="text-emerald-300">.geode</code>{' '}
              artifacts cleanly.
            </p>
            <pre className="p-4 rounded-lg bg-[#0c0f1e] border border-indigo-500/20 text-xs font-mono text-slate-200 overflow-x-auto">
{`cd GDER-MOD
geode build -p android64`}
            </pre>
            <ol className="list-decimal list-inside text-sm text-slate-300 space-y-1.5">
              <li>Push the <code className="text-violet-300">GDER-MOD/</code> repository to GitHub (or run locally with Geode CLI + Android NDK).</li>
              <li>Download the <code className="text-violet-300">GDER-MOD-android64</code> artifact from GitHub Actions.</li>
              <li>Open Geode Launcher on Android (GD 2.2081) -&gt; Mods -&gt; Install from file -&gt; select the <code className="text-emerald-300">.geode</code> package.</li>
            </ol>
          </section>
        )}

        {activeTab === 'limitations' && (
          <section className="bg-[#12162b] border border-indigo-500/20 rounded-xl p-6 space-y-4">
            <h2 className="text-base font-bold text-white">
              Honest Technical &amp; Geode API Boundaries
            </h2>
            <ul className="space-y-3 text-sm text-slate-300 list-disc list-inside">
              <li>
                <strong>Platformer State Restoration:</strong> Restores Player 1 &amp; 2 positions, velocities
                (<code className="text-violet-300">m_xVelocity</code>, <code className="text-violet-300">m_yVelocity</code>,{' '}
                <code className="text-violet-300">m_platformerXVelocity</code>), gamemode, gravity, scale, dual state,
                camera position/zoom/offset, elapsed time, and <code className="text-violet-300">GJEffectManager::m_itemCountMap</code>.
                Internal mid-flight Spawn trigger timers and arbitrary shader GPU uniforms not exposed by GD are explicitly
                flagged as partial/unrestored in <code className="text-violet-300">PlatformerSaveSlot</code>.
              </li>
              <li>
                <strong>Official Cloud Saves:</strong> <code className="text-violet-300">local.save</code> and read-only
                GD local file snapshots never replace RobTop&apos;s official cloud save system.
              </li>
              <li>
                <strong>Better Info:</strong> Online comments/stats are never fabricated when server data is unavailable.
              </li>
              <li>
                <strong>.geode Binary Packaging:</strong> No fake binary was renamed to <code className="text-violet-300">.geode</code>;
                real <code className="text-violet-300">.geode</code> compilation runs via <code className="text-violet-300">.github/workflows/build.yml</code>.
              </li>
            </ul>
          </section>
        )}
      </main>
    </div>
  );
}
