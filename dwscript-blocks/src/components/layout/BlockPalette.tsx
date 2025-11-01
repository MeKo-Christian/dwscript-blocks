import React, { useState } from 'react';
import { getAllCategories } from '../../data/blockDefinitions';
import { BlockType } from '../../types/blocks';
import { 
  ChevronDown, 
  ChevronRight, 
  Search,
  Play,
  Variable,
  GitBranch,
  FunctionSquare,
  Calculator,
  Square,
  Layers,
  Printer
} from 'lucide-react';
import { BlockPaletteItem } from '../blocks/BlockPaletteItem';

const CATEGORIES: { id: BlockType; label: string; icon: React.ReactNode; color: string }[] = [
  { 
    id: 'events', 
    label: 'Events', 
    icon: <Play className="w-5 h-5" />, 
    color: 'text-purple-400' 
  },
  { 
    id: 'variables', 
    label: 'Variables', 
    icon: <Variable className="w-5 h-5" />, 
    color: 'text-orange-400' 
  },
  { 
    id: 'control', 
    label: 'Control Flow', 
    icon: <GitBranch className="w-5 h-5" />, 
    color: 'text-yellow-400' 
  },
  { 
    id: 'functions', 
    label: 'Functions', 
    icon: <FunctionSquare className="w-5 h-5" />, 
    color: 'text-blue-400' 
  },
  { 
    id: 'operators', 
    label: 'Operators', 
    icon: <Calculator className="w-5 h-5" />, 
    color: 'text-green-400' 
  },
  { 
    id: 'classes', 
    label: 'Classes', 
    icon: <Square className="w-5 h-5" />, 
    color: 'text-pink-400' 
  },
  { 
    id: 'arrays', 
    label: 'Arrays', 
    icon: <Layers className="w-5 h-5" />, 
    color: 'text-teal-400' 
  },
  { 
    id: 'wasm', 
    label: 'Output', 
    icon: <Printer className="w-5 h-5" />, 
    color: 'text-red-400' 
  },
];

export function BlockPalette() {
  const [expandedCategories, setExpandedCategories] = useState<Set<BlockType>>(
    new Set(['events', 'variables', 'control'])
  );
  const [searchQuery, setSearchQuery] = useState('');
  
  const categories = getAllCategories();
  
  const toggleCategory = (category: BlockType) => {
    setExpandedCategories(prev => {
      const next = new Set(prev);
      if (next.has(category)) {
        next.delete(category);
      } else {
        next.add(category);
      }
      return next;
    });
  };
  
  const filterBlocks = (blocks: any[]) => {
    if (!searchQuery.trim()) return blocks;
    
    const query = searchQuery.toLowerCase();
    return blocks.filter(block =>
      block.label.toLowerCase().includes(query) ||
      block.description?.toLowerCase().includes(query)
    );
  };
  
  return (
    <aside className="fixed left-0 top-[72px] bottom-0 w-[280px] glass-panel border-r border-white/30 overflow-y-auto z-40">
      <div className="p-6">
        {/* Instructions */}
        <div className="mb-4 p-3 bg-primary-50/10 border border-primary-200/30 rounded-lg">
          <p className="text-xs text-text-secondary leading-relaxed">
            <span className="font-medium text-text-primary">💡 Tip:</span> Drag blocks to canvas or double-click to add
          </p>
        </div>
        
        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="w-4 h-4 text-text-secondary absolute left-3 top-1/2 transform -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search blocks..."
              className="w-full pl-10 pr-4 py-2.5 bg-white/20 backdrop-blur-sm border border-white/30 rounded-lg
                       text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2
                       focus:ring-primary-500 focus:border-transparent transition-all text-sm"
            />
          </div>
        </div>
        
        {/* Categories */}
        <div className="space-y-3">
          {categories.map(category => {
            const blocks = filterBlocks(category.blocks);
            const isExpanded = expandedCategories.has(category.type);
            
            if (searchQuery && blocks.length === 0) return null;
            
            // Find the icon and color for this category
            const categoryInfo = CATEGORIES.find(cat => cat.id === category.type);
            
            return (
              <div key={category.type} className="space-y-2">
                {/* Category Header */}
                <button
                  onClick={() => toggleCategory(category.type)}
                  className="w-full flex items-center justify-between px-3 py-3 bg-white/10
                           hover:bg-white/20 rounded-lg transition-all group hover:scale-[1.02]
                           shadow-sm hover:shadow-md"
                >
                  <div className="flex items-center gap-3">
                    <div className={`${categoryInfo?.color || 'text-white'} group-hover:scale-110 transition-transform`}>
                      {categoryInfo?.icon}
                    </div>
                    <span className="text-lg font-medium text-text-primary">
                      {category.label}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-text-secondary">
                      {blocks.length}
                    </span>
                    {isExpanded ? (
                      <ChevronDown className="w-4 h-4 text-text-secondary group-hover:text-text-primary transition-colors" />
                    ) : (
                      <ChevronRight className="w-4 h-4 text-text-secondary group-hover:text-text-primary transition-colors" />
                    )}
                  </div>
                </button>
                
                {/* Blocks */}
                {isExpanded && (
                  <div className="space-y-2 pl-2">
                    {blocks.map(block => (
                      <BlockPaletteItem key={block.id} block={block} />
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </aside>
  );
}
