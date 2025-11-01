import { create } from 'zustand';
import { PlacedBlock, ConsoleMessage, BlockConnection } from '../types/blocks';
import {
  DWScriptInstance,
  createMockDWScriptInstance,
  loadDWScriptWasm,
  isWasmSupported,
  DWScriptError,
} from '../utils/dwscriptWasm';

interface WorkspaceStore {
  // Workspace state
  blocks: PlacedBlock[];
  connections: BlockConnection[];
  selectedBlockId: string | null;
  zoom: number;
  
  // Code and console
  generatedCode: string;
  consoleMessages: ConsoleMessage[];
  compilationStatus: 'idle' | 'compiling' | 'success' | 'error';
  
  // DWScript WASM instance
  dwscriptInstance: DWScriptInstance | null;
  wasmLoaded: boolean;
  wasmError: string | null;
  
  // Actions
  addBlock: (block: PlacedBlock) => void;
  updateBlock: (instanceId: string, updates: Partial<PlacedBlock>) => void;
  removeBlock: (instanceId: string) => void;
  selectBlock: (instanceId: string | null) => void;
  setZoom: (zoom: number) => void;
  clearWorkspace: () => void;
  
  // Connection actions
  addConnection: (connection: BlockConnection) => void;
  removeConnection: (connectionId: string) => void;
  removeConnectionsForBlock: (blockId: string) => void;
  
  // Code generation
  setGeneratedCode: (code: string) => void;
  
  // Console
  addConsoleMessage: (message: Omit<ConsoleMessage, 'id' | 'timestamp'>) => void;
  clearConsole: () => void;
  setCompilationStatus: (status: 'idle' | 'compiling' | 'success' | 'error') => void;
  
  // WASM integration
  initializeDWScript: (wasmUrl?: string) => Promise<void>;
  compileDWScript: (code: string) => Promise<void>;
}

export const useWorkspaceStore = create<WorkspaceStore>((set, get) => ({
  // Initial state
  blocks: [],
  connections: [],
  selectedBlockId: null,
  zoom: 1,
  generatedCode: '',
  consoleMessages: [],
  compilationStatus: 'idle',
  dwscriptInstance: null,
  wasmLoaded: false,
  wasmError: null,
  
  // Actions
  addBlock: (block) =>
    set((state) => ({
      blocks: [...state.blocks, block],
    })),
    
  updateBlock: (instanceId, updates) =>
    set((state) => ({
      blocks: state.blocks.map((block) =>
        block.instanceId === instanceId ? { ...block, ...updates } : block
      ),
    })),
    
  removeBlock: (instanceId) =>
    set((state) => {
      // Remove connections related to this block
      const filteredConnections = state.connections.filter(
        conn => conn.fromBlockId !== instanceId && conn.toBlockId !== instanceId
      );
      
      return {
        blocks: state.blocks.filter((block) => block.instanceId !== instanceId),
        connections: filteredConnections,
        selectedBlockId: state.selectedBlockId === instanceId ? null : state.selectedBlockId,
      };
    }),
    
  selectBlock: (instanceId) =>
    set({ selectedBlockId: instanceId }),
    
  setZoom: (zoom) =>
    set({ zoom: Math.max(0.25, Math.min(2, zoom)) }),
    
  clearWorkspace: () =>
    set({
      blocks: [],
      connections: [],
      selectedBlockId: null,
      generatedCode: '',
      consoleMessages: [],
      compilationStatus: 'idle',
    }),
    
  // Connection actions
  addConnection: (connection) =>
    set((state) => ({
      connections: [...state.connections, connection],
    })),
    
  removeConnection: (connectionId) =>
    set((state) => ({
      connections: state.connections.filter(conn => 
        `${conn.fromBlockId}-${conn.fromConnectionId}-${conn.toBlockId}-${conn.toConnectionId}` !== connectionId
      ),
    })),
    
  removeConnectionsForBlock: (blockId) =>
    set((state) => ({
      connections: state.connections.filter(conn => 
        conn.fromBlockId !== blockId && conn.toBlockId !== blockId
      ),
    })),
    
  // Code generation
  setGeneratedCode: (code) =>
    set({ generatedCode: code }),
    
  // Console
  addConsoleMessage: (message) =>
    set((state) => ({
      consoleMessages: [
        ...state.consoleMessages,
        {
          ...message,
          id: `msg-${Date.now()}-${Math.random()}`,
          timestamp: Date.now(),
        },
      ],
    })),
    
  clearConsole: () =>
    set({ consoleMessages: [] }),
    
  setCompilationStatus: (status) =>
    set({ compilationStatus: status }),
  
  // WASM integration
  initializeDWScript: async (wasmUrl?: string) => {
    const { addConsoleMessage } = get();
    
    // Check WebAssembly support
    if (!isWasmSupported()) {
      set({ 
        wasmError: 'WebAssembly is not supported in this browser',
        wasmLoaded: false,
      });
      addConsoleMessage({
        type: 'error',
        message: 'WebAssembly is not supported in this browser. Using mock implementation.',
      });
      
      // Fall back to mock instance
      const mockInstance = createMockDWScriptInstance();
      await mockInstance.init({
        onOutput: (text: string) => {
          addConsoleMessage({ type: 'info', message: text });
        },
        onError: (error: DWScriptError) => {
          addConsoleMessage({
            type: 'error',
            message: `${error.type}: ${error.message}`,
          });
        },
      });
      
      set({ dwscriptInstance: mockInstance, wasmLoaded: true });
      return;
    }
    
    try {
      addConsoleMessage({
        type: 'info',
        message: 'Initializing DWScript WebAssembly module...',
      });
      
      let instance: DWScriptInstance;
      
      if (wasmUrl) {
        // Try to load real WASM module
        try {
          instance = await loadDWScriptWasm(wasmUrl);
          addConsoleMessage({
            type: 'success',
            message: 'go-dws WebAssembly module loaded successfully',
          });
        } catch (error) {
          // Fall back to mock if real WASM fails to load
          addConsoleMessage({
            type: 'warning',
            message: `Failed to load go-dws WASM: ${error}. Using mock implementation.`,
          });
          instance = createMockDWScriptInstance();
        }
      } else {
        // No WASM URL provided, use mock
        addConsoleMessage({
          type: 'info',
          message: 'No WASM URL provided. Using mock DWScript implementation.',
        });
        addConsoleMessage({
          type: 'info',
          message: 'To use real go-dws, provide WASM module URL.',
        });
        instance = createMockDWScriptInstance();
      }
      
      // Initialize with callbacks
      await instance.init({
        onOutput: (text: string) => {
          addConsoleMessage({ type: 'info', message: text });
        },
        onError: (error: DWScriptError) => {
          addConsoleMessage({
            type: 'error',
            message: `${error.type}: ${error.message}${error.line ? ` (Line ${error.line})` : ''}`,
          });
        },
        onInput: (prompt: string) => {
          // For now, return empty string for input prompts
          // In a real implementation, this would show a modal
          return '';
        },
      });
      
      const version = instance.version();
      addConsoleMessage({
        type: 'success',
        message: `DWScript ${version.version} initialized (${version.platform})`,
      });
      
      set({ 
        dwscriptInstance: instance, 
        wasmLoaded: true,
        wasmError: null,
      });
    } catch (error) {
      const errorMsg = `Failed to initialize DWScript: ${error}`;
      set({ 
        wasmError: errorMsg,
        wasmLoaded: false,
      });
      addConsoleMessage({
        type: 'error',
        message: errorMsg,
      });
    }
  },
  
  compileDWScript: async (code: string) => {
    const { dwscriptInstance, addConsoleMessage, setCompilationStatus } = get();
    
    if (!dwscriptInstance) {
      addConsoleMessage({
        type: 'error',
        message: 'DWScript engine not initialized. Click Run to initialize.',
      });
      return;
    }
    
    try {
      setCompilationStatus('compiling');
      addConsoleMessage({
        type: 'info',
        message: 'Compiling DWScript code...',
      });
      
      // Compile the code
      const compileResult = await dwscriptInstance.compile(code);
      
      if (!compileResult.success) {
        setCompilationStatus('error');
        
        if (compileResult.errors && compileResult.errors.length > 0) {
          compileResult.errors.forEach(err => {
            addConsoleMessage({
              type: 'error',
              message: `Compilation error at line ${err.line}, column ${err.column}: ${err.message}`,
            });
          });
        } else {
          addConsoleMessage({
            type: 'error',
            message: 'Compilation failed with unknown errors',
          });
        }
        return;
      }
      
      setCompilationStatus('success');
      addConsoleMessage({
        type: 'success',
        message: 'Code compiled successfully!',
      });
      
      // Execute the compiled program
      addConsoleMessage({
        type: 'info',
        message: 'Executing program...',
      });
      
      const runResult = await dwscriptInstance.run(compileResult);
      
      if (runResult.success) {
        addConsoleMessage({
          type: 'success',
          message: `Execution completed in ${runResult.executionTime.toFixed(2)}ms`,
        });
      } else {
        addConsoleMessage({
          type: 'error',
          message: 'Program execution failed',
        });
      }
      
    } catch (error) {
      setCompilationStatus('error');
      addConsoleMessage({
        type: 'error',
        message: `Runtime error: ${error}`,
      });
    }
  },
}));
