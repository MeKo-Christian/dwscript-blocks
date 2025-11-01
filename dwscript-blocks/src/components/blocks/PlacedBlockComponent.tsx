import React, { useState, useRef } from 'react';
import { PlacedBlock, ConnectionPoint } from '../../types/blocks';
import { getBlockById } from '../../data/blockDefinitions';
import { useWorkspaceStore } from '../../store/workspaceStore';
import { findSnapPosition, getConnectionIndicators } from '../../utils/snapDetection';
import { 
  Trash2,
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

interface PlacedBlockComponentProps {
  block: PlacedBlock;
  onSnapPreview?: (snapResult: any) => void;
}

export function PlacedBlockComponent({ block, onSnapPreview }: PlacedBlockComponentProps) {
  const { selectedBlockId, selectBlock, removeBlock, updateBlock, blocks, connections, addConnection } = useWorkspaceStore();
  const definition = getBlockById(block.blockId);
  const [isDragging, setIsDragging] = useState(false);
  const [snapPreview, setSnapPreview] = useState<any>(null);
  const dragRef = useRef<{ startX: number; startY: number; startMouseX: number; startMouseY: number } | null>(null);
  
  if (!definition) return null;
  
  const isSelected = selectedBlockId === block.instanceId;
  
  // Native HTML5 drag event handlers
  const handleDragStart = (e: React.DragEvent) => {
    setIsDragging(true);
    
    // Store initial positions
    const rect = e.currentTarget.getBoundingClientRect();
    dragRef.current = {
      startX: block.x,
      startY: block.y,
      startMouseX: e.clientX,
      startMouseY: e.clientY,
    };
    
    // Set drag data for existing block (different from palette blocks)
    const dragData = {
      source: 'canvas',
      instanceId: block.instanceId,
      blockId: block.blockId,
      currentX: block.x,
      currentY: block.y,
    };
    
    e.dataTransfer.setData('text/plain', JSON.stringify(dragData));
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDrag = (e: React.DragEvent) => {
    if (!isDragging || !dragRef.current) return;

    // Calculate current drag position
    const deltaX = e.clientX - dragRef.current.startMouseX;
    const deltaY = e.clientY - dragRef.current.startMouseY;
    const newX = dragRef.current.startX + deltaX;
    const newY = dragRef.current.startY + deltaY;

    // Check for snap opportunities
    const snapResult = findSnapPosition(block, newX, newY, blocks.filter(b => b.instanceId !== block.instanceId));
    
    if (snapResult?.canSnap) {
      setSnapPreview(snapResult);
      onSnapPreview?.(snapResult);
    } else {
      setSnapPreview(null);
      onSnapPreview?.(null);
    }
  };
  
  const handleDragEnd = (e: React.DragEvent) => {
    setIsDragging(false);
    dragRef.current = null;
    
    // Handle snapping
    if (snapPreview?.canSnap) {
      // Update block position to snap position
      updateBlock(block.instanceId, {
        x: snapPreview.snapX,
        y: snapPreview.snapY,
      });
      
      // Create connection
      const connection = {
        fromBlockId: block.instanceId,
        fromConnectionId: snapPreview.connectionFrom.id,
        toBlockId: snapPreview.targetBlock.instanceId,
        toConnectionId: snapPreview.connectionTo.id,
      };
      
      addConnection(connection);
    }
    
    setSnapPreview(null);
    onSnapPreview?.(null);
  };
  
  const style = {
    position: 'absolute' as const,
    left: block.x,
    top: block.y,
    opacity: isDragging ? 0.7 : 1,
    zIndex: isDragging ? 1000 : isSelected ? 100 : 1,
    userSelect: 'none' as const,
    WebkitUserSelect: 'none' as const,
    MozUserSelect: 'none' as const,
    msUserSelect: 'none' as const,
  };
  
  // Get icon for block
  const getBlockIcon = () => {
    const iconProps = { className: "w-4 h-4 text-white/90" };
    
    switch (definition.id) {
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
  
  const getShapeStyles = () => {
    switch (definition.shape) {
      case 'hat':
        return 'rounded-t-2xl rounded-b-md pt-4';
      case 'reporter':
        return 'rounded-full px-4 py-1.5';
      case 'boolean':
        return 'rounded-lg';
      case 'c-block':
        return 'rounded-md pb-8';
      default:
        return 'rounded-md';
    }
  };
  
  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    selectBlock(block.instanceId);
  };
  
  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation();
    removeBlock(block.instanceId);
  };
  
  const handleParameterChange = (paramId: string, value: any) => {
    updateBlock(block.instanceId, {
      parameters: {
        ...block.parameters,
        [paramId]: value,
      },
    });
  };
  
  // Render connection points
  const renderConnectionPoints = () => {
    if (!definition.connections || !isSelected) return null;
    
    return definition.connections.map((connection, index) => (
      <div
        key={`${connection.id}-${index}`}
        className={`absolute w-3 h-3 rounded-full border-2 border-white/80 transition-all duration-200 ${
          connection.type === 'next' || connection.type === 'statement' 
            ? 'bg-green-500 hover:bg-green-600' 
            : connection.type === 'previous'
            ? 'bg-blue-500 hover:bg-blue-600'
            : connection.type === 'value'
            ? 'bg-orange-500 hover:bg-orange-600'
            : 'bg-purple-500 hover:bg-purple-600'
        } ${isDragging ? 'opacity-100 scale-125' : 'opacity-70'}`}
        style={{
          left: connection.x - 6, // Center the 12px wide dot
          top: connection.y - 6,   // Center the 12px tall dot
          zIndex: 1000,
        }}
        title={`${connection.type} connection`}
      />
    ));
  };
  
  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onDrag={handleDrag}
      onDragEnd={handleDragEnd}
      onClick={handleClick}
      className={`
        block-base min-w-[160px] select-none cursor-grab active:cursor-grabbing
        transition-all duration-200 hover:scale-105 hover:shadow-lg relative
        ${getShapeStyles()}
        ${isSelected ? 'ring-4 ring-primary-500 ring-opacity-50' : ''}
        ${isDragging ? 'z-50 rotate-1 opacity-70' : ''}
        ${snapPreview?.canSnap ? 'ring-4 ring-green-500 ring-opacity-70' : ''}
      `}
      style={{
        ...style,
        backgroundColor: definition.color,
        borderColor: `${definition.color}dd`,
      }}
    >
      {/* Connection Points */}
      {renderConnectionPoints()}
      
      {/* Block Label */}
      <div className="flex items-center justify-between gap-2 mb-2 pointer-events-none">
        <div className="flex items-center gap-2">
          {getBlockIcon()}
          <span className="text-white font-medium text-sm drop-shadow-sm">
            {definition.label}
          </span>
        </div>
        
        {isSelected && (
          <button
            onClick={handleDelete}
            className="p-1 hover:bg-black/20 rounded transition-colors pointer-events-auto"
            title="Delete block"
          >
            <Trash2 className="w-3.5 h-3.5 text-white" />
          </button>
        )}
      </div>
      
      {/* Parameters */}
      {definition.parameters && definition.parameters.length > 0 && (
        <div className="space-y-1.5 pointer-events-auto">
          {definition.parameters.map(param => (
            <div key={param.id} className="flex items-center gap-2">
              <span className="text-white/80 text-xs">{param.name}:</span>
              <input
                type={param.type === 'number' ? 'number' : 'text'}
                value={block.parameters[param.id] ?? param.defaultValue ?? ''}
                onChange={(e) => handleParameterChange(param.id, e.target.value)}
                onClick={(e) => e.stopPropagation()}
                className="flex-1 px-2 py-0.5 bg-white/20 border border-white/30 rounded
                         text-white text-xs focus:outline-none focus:ring-1 focus:ring-white/50
                         min-w-0"
                placeholder={String(param.defaultValue || '')}
              />
            </div>
          ))}
        </div>
      )}
      
      {/* C-Block Interior Slot */}
      {definition.shape === 'c-block' && (
        <div className="mt-3 p-2 bg-black/10 rounded min-h-[40px] border border-white/20">
          <span className="text-white/50 text-xs italic">
            Drag blocks here
          </span>
        </div>
      )}
    </div>
  );
}
