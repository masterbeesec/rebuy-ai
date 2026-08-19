import React, { useState } from 'react';
import { PRD_SECTIONS, PRD_METADATA } from '../data/prdDocumentation';
import { 
  FileText, 
  Search, 
  Copy, 
  Check, 
  Download, 
  BookOpen, 
  Layers, 
  Code2, 
  ShieldCheck, 
  Database,
  ArrowRight,
  Sparkles
} from 'lucide-react';

export const PRDViewer: React.FC = () => {
  const [selectedSectionId, setSelectedSectionId] = useState<string>(PRD_SECTIONS[0].id);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [copiedIndex, setCopiedIndex] = useState<string | null>(null);

  const filteredSections = PRD_SECTIONS.filter(s => 
    s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.subtitle.toLowerCase().includes(searchQuery.toLowerCase()) ||
    s.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const activeSection = PRD_SECTIONS.find(s => s.id === selectedSectionId) || PRD_SECTIONS[0];

  const handleCopyCode = (code: string, id: string) => {
    navigator.clipboard.writeText(code);
    setCopiedIndex(id);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const handleExportMarkdown = () => {
    const fullMarkdown = `# ${PRD_METADATA.documentTitle}
Status: ${PRD_METADATA.status}
Version: ${PRD_METADATA.version}
Date: ${PRD_METADATA.lastUpdated}
Author: ${PRD_METADATA.author}
Target Market: ${PRD_METADATA.targetMarket}

---

${PRD_SECTIONS.map(s => `## ${s.number} ${s.title}\n*${s.subtitle}*\n\n${s.content}\n\n${
  s.codeSnippets?.map(c => `### ${c.description} (${c.filename})\n\`\`\`${c.language}\n${c.code}\n\`\`\``).join('\n\n') || ''
}`).join('\n\n---\n\n')}
`;

    const blob = new Blob([fullMarkdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ReBuy_AI_PRD_Architecture_v1.0.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner */}
      <div className="rounded-2xl border border-indigo-100 bg-gradient-to-r from-indigo-900 via-indigo-950 to-slate-900 p-6 text-white shadow-md">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div className="space-y-1.5">
            <div className="inline-flex items-center gap-2 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-semibold text-indigo-300 backdrop-blur-sm border border-indigo-400/30">
              <Sparkles className="h-3.5 w-3.5" />
              <span>Phase 1 Milestone Deliverable</span>
            </div>
            <h1 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
              ReBuy AI — Product Requirements Document & Technical Architecture
            </h1>
            <p className="text-sm text-indigo-200 max-w-2xl">
              Production-grade software specification, mathematical models (RFM & Churn AI), REST API contracts, and MongoDB/PostgreSQL sharding & indexing architecture.
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={handleExportMarkdown}
              className="flex items-center gap-2 rounded-xl bg-white/10 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-sm hover:bg-white/20 transition border border-white/20 shadow-xs"
            >
              <Download className="h-4 w-4" />
              <span>Export PRD (.md)</span>
            </button>
          </div>
        </div>

        {/* Metadata Badges */}
        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3 border-t border-indigo-800/60 pt-4 text-xs">
          <div>
            <span className="text-indigo-300 block">Version:</span>
            <span className="font-semibold text-white">{PRD_METADATA.version}</span>
          </div>
          <div>
            <span className="text-indigo-300 block">Status:</span>
            <span className="font-semibold text-emerald-400">{PRD_METADATA.status}</span>
          </div>
          <div>
            <span className="text-indigo-300 block">Target Verticals:</span>
            <span className="font-semibold text-white">Fashion, Cosmetics, Electronics, Food</span>
          </div>
          <div>
            <span className="text-indigo-300 block">Primary Metric:</span>
            <span className="font-semibold text-amber-300">Incremental Recovered Revenue</span>
          </div>
        </div>
      </div>

      {/* Main PRD Split Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Index Nav */}
        <div className="lg:col-span-4 space-y-3">
          {/* Search Box */}
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search specifications & schemas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-white pl-9 pr-4 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
            />
          </div>

          {/* Section List */}
          <div className="rounded-xl border border-slate-200 bg-white p-2 shadow-2xs space-y-1">
            {filteredSections.map((sec) => {
              const isSelected = sec.id === selectedSectionId;
              return (
                <button
                  key={sec.id}
                  onClick={() => setSelectedSectionId(sec.id)}
                  className={`w-full text-left p-3 rounded-lg transition-all flex items-start justify-between ${
                    isSelected
                      ? 'bg-indigo-50 border border-indigo-200 text-indigo-950 font-medium shadow-2xs'
                      : 'text-slate-700 hover:bg-slate-50 border border-transparent'
                  }`}
                >
                  <div className="space-y-1 min-w-0 pr-2">
                    <div className="flex items-center gap-2">
                      <span className={`text-[11px] font-bold px-1.5 py-0.5 rounded ${
                        isSelected ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-600'
                      }`}>
                        {sec.number}
                      </span>
                      <span className="text-xs font-bold truncate">{sec.title}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 line-clamp-1">{sec.subtitle}</p>
                  </div>
                  <ArrowRight className={`h-4 w-4 shrink-0 mt-1 ${isSelected ? 'text-indigo-600' : 'text-slate-300'}`} />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Content Viewer */}
        <div className="lg:col-span-8 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-xs space-y-6">
            {/* Header of Active Section */}
            <div className="border-b border-slate-100 pb-4">
              <div className="flex items-center gap-2 text-xs font-bold text-indigo-600 uppercase tracking-wider">
                <span>Section {activeSection.number}</span>
                <span>•</span>
                <span>{activeSection.category} Specification</span>
              </div>
              <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 mt-1">
                {activeSection.title}
              </h2>
              <p className="text-sm text-slate-500 mt-1">
                {activeSection.subtitle}
              </p>
            </div>

            {/* Markdown rendered view */}
            <div className="prose prose-slate max-w-none text-xs sm:text-sm text-slate-700 leading-relaxed whitespace-pre-line">
              {activeSection.content}
            </div>

            {/* Attached Production Code Snippets */}
            {activeSection.codeSnippets && activeSection.codeSnippets.length > 0 && (
              <div className="mt-8 space-y-4 pt-6 border-t border-slate-100">
                <div className="flex items-center gap-2">
                  <Code2 className="h-4 w-4 text-indigo-600" />
                  <h3 className="text-sm font-bold text-slate-900">
                    Production Architecture & Implementation Snippets
                  </h3>
                </div>

                {activeSection.codeSnippets.map((snippet, idx) => {
                  const snippetId = `${activeSection.id}-${idx}`;
                  const isCopied = copiedIndex === snippetId;

                  return (
                    <div key={idx} className="rounded-xl border border-slate-800 bg-slate-950 overflow-hidden shadow-sm">
                      {/* Code Header */}
                      <div className="flex items-center justify-between bg-slate-900 px-4 py-2.5 text-xs text-slate-300 border-b border-slate-800">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-indigo-400 font-semibold">{snippet.filename}</span>
                          <span className="text-slate-500">({snippet.language})</span>
                        </div>
                        <button
                          onClick={() => handleCopyCode(snippet.code, snippetId)}
                          className="flex items-center gap-1.5 rounded-md bg-slate-800 px-2.5 py-1 text-[11px] font-medium text-slate-300 hover:bg-slate-700 transition"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3 w-3 text-emerald-400" />
                              <span className="text-emerald-400">Copied</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>Copy Code</span>
                            </>
                          )}
                        </button>
                      </div>

                      {/* Code Content */}
                      <div className="p-4 overflow-x-auto">
                        <pre className="font-mono text-xs text-emerald-300 leading-relaxed">
                          <code>{snippet.code}</code>
                        </pre>
                      </div>
                      
                      <div className="bg-slate-900/60 px-4 py-2 text-[11px] text-slate-400 border-t border-slate-900">
                        📌 {snippet.description}
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
