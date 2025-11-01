import React from 'react';
import { BlockDefinition } from '../../types/blocks';
import { useWorkspaceStore } from '../../store/workspaceStore';
import { 
  Play, 
  Clock, 
  Variable, 
  RotateCcw, 
  GitBranch, 
  Repeat, 
  RefreshCw, 
  FunctionSquare,
  Zap,
  Plus,
  Minus,
  X,
  Divide,
  Equal,
  ChevronRight,
  ChevronLeft,
  Ampersand,
  Circle,
  Shuffle,
  Square,
  Layers,
  Grid3X3,
  Search,
  Printer,
  MessageSquare
} from 'lucide-react';

interface BlockPaletteItemProps {
  block: BlockDefinition;
}

export function BlockPaletteItem({ block }: BlockPaletteItemProps) {
  const { addBlock, addConsoleMessage } = useWorkspaceStore();

  // Handle double-click to add block to canvas
  const handleDoubleClick = () => {
    const existingBlocks = useWorkspaceStore.getState().blocks;
    const baseX = 50;
    const baseY = 50;
    const offset = existingBlocks.length * 20;
    
    const newBlock = {
      instanceId: `block-${Date.now()}-${Math.random()}`,
      blockId: block.id,
      x: baseX + offset,
      y: baseY + offset,
      parameters: {},
      children: [],
    };
    
    addBlock(newBlock);
    
    addConsoleMessage({
      type: 'success',
      message: `Added ${block.label} block to canvas (double-click)`,
    });
  };

  // Handle HTML5 drag start
  const handleDragStart = (e: React.DragEvent) => {
    // Store the block data in the drag data as JSON
    const dragData = {
      source: 'palette',
      blockId: block.id,
    };
    
    e.dataTransfer.setData('text/plain', JSON.stringify(dragData));
    e.dataTransfer.effectAllowed = 'copy';
    
    // Set drag image
    e.dataTransfer.setDragImage(e.currentTarget as HTMLElement, 20, 20);
  };

  // Get icon for block
  const getBlockIcon = () => {
    const iconProps = { className: "w-4 h-4 text-white/90" };
    
    switch (block.id) {
      // Events
      case 'program-start': return <Play {...iconProps} />;
      case 'on-timer': return <Clock {...iconProps} />;
      
      // Variables
      case 'declare-variable': return <Variable {...iconProps} />;
      case 'set-variable': return <RotateCcw {...iconProps} />;
      case 'get-variable': return <Variable {...iconProps} />;
      
      // Control Flow
      case 'if-statement': return <GitBranch {...iconProps} />;
      case 'if-else-statement': return <GitBranch {...iconProps} />;
      case 'for-loop': return <Repeat {...iconProps} />;
      case 'while-loop': return <RefreshCw {...iconProps} />;
      case 'repeat-until': return <Repeat {...iconProps} />;
      
      // Functions
      case 'call-function': return <FunctionSquare {...iconProps} />;
      case 'define-function': return <FunctionSquare {...iconProps} />;
      case 'return-value': return <Zap {...iconProps} />;
      
      // Operators
      case 'add': return <Plus {...iconProps} />;
      case 'subtract': return <Minus {...iconProps} />;
      case 'multiply': return <X {...iconProps} />;
      case 'divide': return <Divide {...iconProps} />;
      case 'equals': return <Equal {...iconProps} />;
      case 'greater-than': return <ChevronRight {...iconProps} />;
      case 'less-than': return <ChevronLeft {...iconProps} />;
      case 'and': return <Ampersand {...iconProps} />;
      case 'or': return <Circle {...iconProps} />;
      case 'random': return <Shuffle {...iconProps} />;
      
      // Classes
      case 'create-object': return <Square {...iconProps} />;
      case 'call-method': return <Zap {...iconProps} />;
      case 'get-property': return <Variable {...iconProps} />;
      
      // Arrays
      case 'create-array': return <Layers {...iconProps} />;
      case 'get-item': return <Grid3X3 {...iconProps} />;
      case 'set-item': return <Grid3X3 {...iconProps} />;
      case 'array-length': return <Search {...iconProps} />;
      
      // Output
      case 'print': return <Printer {...iconProps} />;
      case 'show-message': return <MessageSquare {...iconProps} />;
      
      default: return <Square {...iconProps} />;
    }
  };

  // Shape-specific styles
  const getShapeStyles = () => {
    switch (block.shape) {
      case 'hat':
        return 'rounded-t-2xl rounded-b-md pt-4';
      case 'reporter':
        return 'rounded-full px-4';
      case 'boolean':
        return 'rounded-lg';
      case 'c-block':
        return 'rounded-md pb-8';
      default:
        return 'rounded-md';
    }
  };

  return (
    <div
      draggable={true}
      onDragStart={handleDragStart}
      onDoubleClick={handleDoubleClick}
      className={`
        block-base cursor-grab active:cursor-grabbing select-none
        transition-all duration-200 hover:scale-105 hover:shadow-lg
        ${getShapeStyles()}
      `}
      style={{
        backgroundColor: block.color,
        borderColor: `${block.color}dd`,
        userSelect: 'none',
        WebkitUserSelect: 'none',
        MozUserSelect: 'none',
        msUserSelect: 'none',
      }}
      title={`${block.description}\n\nDrag to canvas or double-click to add`}
    >
      <div className="flex items-center gap-2 pointer-events-none">
        {getBlockIcon()}
        {block.shape === 'boolean' && (
          <div className="w-4 h-4 border-2 border-white/50 rounded" />
        )}
        <span className="text-white font-medium text-sm whitespace-nowrap drop-shadow-sm">
          {block.label}
        </span>
      </div>
    </div>
  );
}