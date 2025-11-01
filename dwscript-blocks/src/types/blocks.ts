// Block type definitions
export type BlockType =
  | 'events'
  | 'variables'
  | 'control'
  | 'functions'
  | 'operators'
  | 'classes'
  | 'arrays'
  | 'wasm';

// Block shape types
export type BlockShape = 'hat' | 'stack' | 'reporter' | 'boolean' | 'c-block';

// Connection types
export type ConnectionType = 'previous' | 'next' | 'value' | 'boolean' | 'statement';

// Connection point definition
export interface ConnectionPoint {
  type: ConnectionType;
  id: string;
  x: number; // Relative position within block
  y: number; // Relative position within block
  acceptTypes?: ConnectionType[]; // What types this connection accepts
}

// Block connection
export interface BlockConnection {
  fromBlockId: string;
  fromConnectionId: string;
  toBlockId: string;
  toConnectionId: string;
}

// Parameter types
export type ParameterType = 'number' | 'string' | 'boolean' | 'any';

// Block parameter definition
export interface BlockParameter {
  id: string;
  name: string;
  type: ParameterType;
  defaultValue?: any;
}

// Block definition
export interface BlockDefinition {
  id: string;
  category: BlockType;
  label: string;
  shape: BlockShape;
  color: string;
  parameters?: BlockParameter[];
  code?: string; // DWScript code template
  description?: string;
  connections?: ConnectionPoint[]; // Connection points for this block type
}

// Placed block instance
export interface PlacedBlock {
  instanceId: string;
  blockId: string;
  x: number;
  y: number;
  parameters: Record<string, any>;
  children?: PlacedBlock[]; // For C-blocks
  connectedTo?: BlockConnection[]; // Outgoing connections from this block
  connectedFrom?: BlockConnection[]; // Incoming connections to this block
}

// Snap detection result
export interface SnapResult {
  canSnap: boolean;
  snapX: number;
  snapY: number;
  targetBlock: PlacedBlock;
  connectionFrom: ConnectionPoint;
  connectionTo: ConnectionPoint;
}

// Workspace state
export interface WorkspaceState {
  blocks: PlacedBlock[];
  selectedBlockId: string | null;
  zoom: number;
  connections: BlockConnection[]; // Global connections list
}

// Code generation result
export interface CodeGeneration {
  code: string;
  errors: string[];
}

// Console output
export interface ConsoleMessage {
  id: string;
  type: 'info' | 'success' | 'error' | 'warning';
  message: string;
  timestamp: number;
}
