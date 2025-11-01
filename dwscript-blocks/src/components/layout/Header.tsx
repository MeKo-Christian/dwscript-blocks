import React from 'react';
import { Download } from 'lucide-react';

interface HeaderProps {
  onNew: () => void;
  onSave: () => void;
  onLoad: () => void;
  onRun: () => void;
  onDownload: () => void;
  projectName: string;
  onProjectNameChange: (name: string) => void;
}

export function Header({
  onNew,
  onSave,
  onLoad,
  onRun,
  onDownload,
  projectName,
  onProjectNameChange,
}: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 h-[72px] glass-panel-emphasized z-50 border-b border-white/20">
      <div className="h-full px-6 flex items-center justify-between">
        {/* Logo and Title */}
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
            </svg>
          </div>
          <h1 className="text-xl font-heading font-semibold text-text-primary">
            DWScript Blocks
          </h1>
        </div>
        
        {/* Project Name */}
        <div className="flex-1 max-w-md mx-8">
          <input
            type="text"
            value={projectName}
            onChange={(e) => onProjectNameChange(e.target.value)}
            className="w-full px-4 py-2 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg
                     text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2
                     focus:ring-primary-500 focus:border-transparent transition-all"
            placeholder="Untitled Project"
          />
        </div>
        
        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={onNew}
            className="px-4 py-2 bg-white/15 hover:bg-white/25 border border-white/30 rounded-lg
                     text-text-primary transition-all duration-fast"
            title="New Project"
          >
            New
          </button>
          
          <button
            onClick={onLoad}
            className="px-4 py-2 bg-white/15 hover:bg-white/25 border border-white/30 rounded-lg
                     text-text-primary transition-all duration-fast"
            title="Load Project"
          >
            Load
          </button>
          
          <button
            onClick={onSave}
            className="px-4 py-2 bg-white/15 hover:bg-white/25 border border-white/30 rounded-lg
                     text-text-primary transition-all duration-fast"
            title="Save Project"
          >
            Save
          </button>
          
          <button
            onClick={onDownload}
            className="px-4 py-2 bg-white/15 hover:bg-white/25 border border-white/30 rounded-lg
                     text-text-primary transition-all duration-fast flex items-center gap-2"
            title="Download Project Source Code"
          >
            <Download className="w-4 h-4" />
            Download
          </button>
          
          <div className="w-px h-8 bg-white/20" />
          
          <button
            onClick={onRun}
            className="px-6 py-2.5 bg-primary-500 hover:bg-primary-600 active:bg-primary-900
                     rounded-lg text-white font-semibold shadow-button
                     transform hover:scale-102 active:scale-98 transition-all duration-fast"
            title="Compile & Run"
          >
            <span className="flex items-center gap-2">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Run
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
