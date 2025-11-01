import React, { useState } from 'react';
import { useWorkspaceStore } from '../../store/workspaceStore';
import { PlacedBlockComponent } from '../blocks/PlacedBlockComponent';
import { getConnectionIndicators } from '../../utils/snapDetection';
import { ZoomIn, ZoomOut, Trash2 } from 'lucide-react';

export function BlockCanvas() {
  const { blocks, zoom, setZoom, selectBlock, addBlock, addConsoleMessage, updateBlock } = useWorkspaceStore();
  const [isOver, setIsOver] = useState(false);
  const [dragSourceType, setDragSourceType] = useState<string | null>(null);
  const [connectionIndicators, setConnectionIndicators] = useState<any[]>([]);
  const [snapPreview, setSnapPreview] = useState<any>(null);
  
  const handleZoomIn = () => setZoom(zoom + 0.1);
  const handleZoomOut = () => setZoom(zoom - 0.1);
  
  // Handle snap preview from dragging blocks
  const handleSnapPreview = (snapResult: any) => {
    setSnapPreview(snapResult);
  };
  
  // Native HTML5 drag and drop event handlers
  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault(); // Allow drop
    e.dataTransfer.dropEffect = dragSourceType === 'palette' ? 'copy' : 'move';
  };
  
  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    
    // Try to determine drag source from the drag data
    const dragData = e.dataTransfer.getData('text/plain');
    if (dragData) {
      try {
        const data = JSON.parse(dragData);
        setDragSourceType(data.source);
        // Only show drop zone for palette blocks, not existing canvas blocks
        if (data.source === 'palette') {
          setIsOver(true);
        }
      } catch (error) {
        // Fallback: assume it's from palette if we can't parse
        setDragSourceType('palette');
        setIsOver(true);
      }
    }
  };
  
  const handleDragLeave = (e: React.DragEvent) => {
    // Only set isOver to false if we're leaving the canvas container
    if (e.currentTarget === e.target) {
      setIsOver(false);
      setDragSourceType(null);
      setConnectionIndicators([]);
    }
  };
  
  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsOver(false);
    setDragSourceType(null);
    setConnectionIndicators([]);
    
    // Get the drag data
    const dragData = e.dataTransfer.getData('text/plain');
    if (!dragData) return;
    
    try {
      const data = JSON.parse(dragData);
      
      // Calculate drop position relative to canvas
      const canvasRect = e.currentTarget.getBoundingClientRect();
      const x = Math.max(20, (e.clientX - canvasRect.left) / zoom);
      const y = Math.max(20, (e.clientY - canvasRect.top) / zoom);
      
      if (data.source === 'palette' && data.blockId) {
        // Handle new block from palette
        const newBlock = {
          instanceId: `block-${Date.now()}-${Math.random()}`,
          blockId: data.blockId,
          x: Math.min(x, 400), // Prevent blocks from going too far right
          y: Math.min(y, 400), // Prevent blocks from going too far down
          parameters: {},
          children: [],
        };
        
        addBlock(newBlock);
        
        addConsoleMessage({
          type: 'info',
          message: `Added ${data.blockId} block to canvas (drag & drop)`,
        });
      } else if (data.source === 'canvas' && data.instanceId) {
        // Handle moving existing block (if not snapped, fall back to regular position update)
        if (!snapPreview?.canSnap) {
          updateBlock(data.instanceId, {
            x: Math.max(0, Math.min(x, 400)),
            y: Math.max(0, Math.min(y, 400)),
          });
          
          addConsoleMessage({
            type: 'info',
            message: `Moved ${data.blockId} block`,
          });
        }
      }
    } catch (error) {
      console.error('Failed to parse drag data:', error);
    }
  };
  
  return (
    <div 
      className={`fixed left-[280px] top-[72px] right-[30%] bottom-0 glass-panel-subtle border-r border-white/25 transition-all duration-200 ${
        isOver ? 'bg-primary-100/30 border-primary-400/70 shadow-lg' : ''
      }`}
      onDragOver={handleDragOver}
      onDragEnter={handleDragEnter}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
        {/* Canvas Container */}
        <div className="relative w-full h-full overflow-hidden">
          {/* Drop Zone Indicator */}
          {isOver && (
            <div className="absolute inset-4 border-2 border-dashed border-primary-400 rounded-lg bg-primary-50/10 flex items-center justify-center z-10">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-2 rounded-full bg-primary-400/20 flex items-center justify-center">
                  <svg className="w-8 h-8 text-primary-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                </div>
                <p className="text-primary-600 font-medium">Drop block here</p>
              </div>
            </div>
          )}
          {/* Grid Background */}
          <div
            className="absolute inset-0 dot-grid"
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: 'top left',
            }}
          />
          
          {/* Blocks Layer */}
          <div
            className="absolute inset-0"
            style={{
              transform: `scale(${zoom})`,
              transformOrigin: 'top left',
            }}
          >
            {blocks.length === 0 ? (
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center">
                <svg className="w-24 h-24 text-text-secondary/30 mx-auto mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
                <p className="text-text-secondary text-lg font-medium mb-2">Start Building Your Program</p>
                <p className="text-text-secondary/70 text-sm mb-1">
                  <span className="font-medium">Drag blocks</span> from the left palette to here
                </p>
                <p className="text-text-secondary/70 text-sm">
                  or <span className="font-medium">double-click</span> any block to add it
                </p>
                <p className="text-text-secondary/50 text-xs mt-3">
                  Tip: Start with a Program Start block from Events
                </p>
              </div>
            ) : (
              blocks.map(block => (
                <PlacedBlockComponent 
                  key={block.instanceId} 
                  block={block} 
                  onSnapPreview={handleSnapPreview}
                />
              ))
            )}
            
            {/* Connection Indicators */}
            {connectionIndicators.map((indicator, index) => (
              <div
                key={index}
                className={`absolute w-4 h-4 rounded-full border-2 border-white transition-all duration-200 ${
                  indicator.canConnect 
                    ? 'bg-green-500 border-green-300 animate-pulse' 
                    : 'bg-gray-400 border-gray-300'
                }`}
                style={{
                  left: indicator.x - 8,
                  top: indicator.y - 8,
                  zIndex: 1001,
                }}
              />
            ))}
            
            {/* Snap Preview Indicator */}
            {snapPreview?.canSnap && (
              <div
                className="absolute border-2 border-green-500 border-dashed rounded-md bg-green-500/20 pointer-events-none"
                style={{
                  left: snapPreview.snapX,
                  top: snapPreview.snapY,
                  width: 160, // Approximate block width
                  height: 40, // Approximate block height
                  zIndex: 999,
                }}
              >
                <div className="absolute -top-6 left-0 text-green-600 text-xs font-medium">
                  Snap to connect
                </div>
              </div>
            )}
          </div>
          
          {/* Controls */}
          <div className="absolute bottom-6 right-6 flex flex-col gap-2">
            <button
              onClick={handleZoomIn}
              className="w-12 h-12 glass-panel hover:bg-white/30 rounded-full flex items-center
                       justify-center transition-all shadow-lg"
              title="Zoom In"
            >
              <ZoomIn className="w-5 h-5 text-text-primary" />
            </button>
            
            <button
              onClick={handleZoomOut}
              className="w-12 h-12 glass-panel hover:bg-white/30 rounded-full flex items-center
                       justify-center transition-all shadow-lg"
              title="Zoom Out"
            >
              <ZoomOut className="w-5 h-5 text-text-primary" />
            </button>
            
            <div className="w-12 h-12 glass-panel rounded-full flex items-center justify-center shadow-lg">
              <span className="text-xs font-medium text-text-primary">
                {Math.round(zoom * 100)}%
              </span>
            </div>
          </div>
          
          {/* Trash Zone */}
          <div className="absolute bottom-6 left-6">
            <div className="w-14 h-14 glass-panel hover:bg-error-50/50 rounded-full flex items-center
                          justify-center transition-all shadow-lg group">
              <Trash2 className="w-6 h-6 text-text-secondary group-hover:text-error-500 transition-colors" />
            </div>
          </div>
        </div>
    </div>
  );
}
