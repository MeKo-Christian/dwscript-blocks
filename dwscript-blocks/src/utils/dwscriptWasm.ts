/**
 * go-dws WebAssembly Integration
 * Based on go-dws JavaScript API documentation
 */

export interface DWScriptInstance {
  init(options: DWScriptInitOptions): Promise<void>;
  compile(source: string): Promise<CompileResult>;
  run(program: CompileResult): Promise<RunResult>;
  eval(source: string): Promise<RunResult>;
  on(event: 'output' | 'error' | 'input', callback: Function): void;
  version(): VersionInfo;
  dispose(): void;
}

export interface DWScriptInitOptions {
  onOutput?: (text: string) => void;
  onError?: (error: DWScriptError) => void;
  onInput?: (prompt: string) => string;
  fs?: any; // Filesystem interface (currently logs warning)
}

export interface CompileResult {
  id: number;
  success: boolean;
  errors?: CompilationError[];
}

export interface RunResult {
  success: boolean;
  output: string;
  executionTime: number;
}

export interface VersionInfo {
  version: string;
  build: string;
  platform: string;
}

export interface DWScriptError {
  type: 'InitializationError' | 'ArgumentError' | 'CompileError' | 'RuntimeError' | 'ProgramError';
  message: string;
  line?: number;
  column?: number;
  source?: string;
}

export interface CompilationError {
  line: number;
  column: number;
  message: string;
}

/**
 * Load and initialize the go-dws WebAssembly module
 */
export async function loadDWScriptWasm(wasmUrl: string): Promise<DWScriptInstance> {
  try {
    console.log('[DWScript WASM] Loading go-dws WebAssembly module...');
    
    // First, load the Go WebAssembly glue code if not already loaded
    if (!(window as any).Go) {
      console.log('[DWScript WASM] Loading wasm_exec.js...');
      await loadWasmExecJS();
    }
    
    // Create Go instance
    const go = new (window as any).Go();
    
    console.log('[DWScript WASM] Fetching WASM module...');
    const response = await fetch(wasmUrl);
    
    if (!response.ok) {
      throw new Error(`Failed to fetch WASM module: ${response.statusText}`);
    }
    
    console.log('[DWScript WASM] Instantiating WASM module...');
    const result = await WebAssembly.instantiateStreaming(response, go.importObject);
    
    console.log('[DWScript WASM] Running Go runtime...');
    // Start the Go runtime
    go.run(result.instance);
    
    // Wait for DWScript to be available on the global scope
    let attempts = 0;
    const maxAttempts = 100; // 10 seconds timeout
    
    while (attempts < maxAttempts) {
      if ((window as any).DWScript) {
        console.log('[DWScript WASM] DWScript global object found!');
        break;
      }
      await new Promise(resolve => setTimeout(resolve, 100));
      attempts++;
    }
    
    if (!(window as any).DWScript) {
      throw new Error('DWScript global object not found after WASM initialization. The module may not have exported DWScript correctly.');
    }
    
    // Create a wrapper instance that matches our interface
    const dwscriptClass = (window as any).DWScript;
    const instance = new dwscriptClass();
    
    console.log('[DWScript WASM] WebAssembly module loaded successfully!');
    return instance;
  } catch (error) {
    console.error('Failed to load go-dws WASM module:', error);
    throw new Error(`WASM module loading failed: ${error}`);
  }
}

/**
 * Load the Go WebAssembly support script
 */
async function loadWasmExecJS(): Promise<void> {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = '/wasm_exec.js';
    script.onload = () => {
      console.log('[DWScript WASM] wasm_exec.js loaded successfully');
      resolve();
    };
    script.onerror = (error) => {
      console.error('[DWScript WASM] Failed to load wasm_exec.js:', error);
      reject(new Error('Failed to load wasm_exec.js'));
    };
    document.head.appendChild(script);
  });
}

/**
 * Alternative: Load WASM from a blob/arraybuffer if not streaming
 */
export async function loadDWScriptWasmFromBuffer(buffer: ArrayBuffer): Promise<DWScriptInstance> {
  try {
    const module = await WebAssembly.instantiate(buffer);
    const instance = (window as any).DWScript as DWScriptInstance;
    
    if (!instance) {
      throw new Error('DWScript instance not found after WASM instantiation.');
    }
    
    return instance;
  } catch (error) {
    console.error('Failed to instantiate go-dws WASM module:', error);
    throw new Error(`WASM instantiation failed: ${error}`);
  }
}

/**
 * Mock implementation for development/testing
 * This simulates the go-dws API when the real WASM is not available
 */
export function createMockDWScriptInstance(): DWScriptInstance {
  let outputCallback: ((text: string) => void) | null = null;
  let errorCallback: ((error: DWScriptError) => void) | null = null;
  let inputCallback: ((prompt: string) => string) | null = null;
  
  return {
    async init(options: DWScriptInitOptions): Promise<void> {
      outputCallback = options.onOutput || null;
      errorCallback = options.onError || null;
      inputCallback = options.onInput || null;
      
      console.log('[Mock DWScript] Initialized with options:', options);
    },
    
    async compile(source: string): Promise<CompileResult> {
      console.log('[Mock DWScript] Compiling source:', source);
      
      // Simulate basic syntax checking
      if (!source.trim()) {
        return {
          id: 0,
          success: false,
          errors: [{
            line: 1,
            column: 1,
            message: 'Empty program',
          }],
        };
      }
      
      // Check for basic syntax errors
      if (!source.includes('begin') || !source.includes('end')) {
        return {
          id: 0,
          success: false,
          errors: [{
            line: 1,
            column: 1,
            message: 'Expected "begin...end" block',
          }],
        };
      }
      
      // Simulate successful compilation
      return {
        id: Date.now(),
        success: true,
      };
    },
    
    async run(program: CompileResult): Promise<RunResult> {
      console.log('[Mock DWScript] Running program:', program);
      
      if (!program.success) {
        if (errorCallback) {
          errorCallback({
            type: 'ProgramError',
            message: 'Cannot run a failed compilation',
          });
        }
        
        return {
          success: false,
          output: '',
          executionTime: 0,
        };
      }
      
      const startTime = performance.now();
      
      // Simulate execution output
      if (outputCallback) {
        outputCallback('Program executed successfully');
        outputCallback('Hello from DWScript!');
      }
      
      const endTime = performance.now();
      
      return {
        success: true,
        output: 'Program executed successfully\nHello from DWScript!',
        executionTime: endTime - startTime,
      };
    },
    
    async eval(source: string): Promise<RunResult> {
      console.log('[Mock DWScript] Evaluating:', source);
      
      const compileResult = await this.compile(source);
      if (!compileResult.success) {
        return {
          success: false,
          output: '',
          executionTime: 0,
        };
      }
      
      return this.run(compileResult);
    },
    
    on(event: 'output' | 'error' | 'input', callback: Function): void {
      if (event === 'output') {
        outputCallback = callback as (text: string) => void;
      } else if (event === 'error') {
        errorCallback = callback as (error: DWScriptError) => void;
      } else if (event === 'input') {
        inputCallback = callback as (prompt: string) => string;
      }
    },
    
    version(): VersionInfo {
      return {
        version: '0.1.0-mock',
        build: 'development',
        platform: 'browser-wasm-mock',
      };
    },
    
    dispose(): void {
      outputCallback = null;
      errorCallback = null;
      inputCallback = null;
      console.log('[Mock DWScript] Disposed');
    },
  };
}

/**
 * Parse DWScript compilation errors for display
 */
export function formatCompilationErrors(errors: CompilationError[]): string[] {
  return errors.map(err => 
    `Line ${err.line}, Column ${err.column}: ${err.message}`
  );
}

/**
 * Check if WebAssembly is supported
 */
export function isWasmSupported(): boolean {
  try {
    if (typeof WebAssembly === 'object' &&
        typeof WebAssembly.instantiate === 'function') {
      // Test with a minimal valid WASM module
      const module = new WebAssembly.Module(
        Uint8Array.of(0x0, 0x61, 0x73, 0x6d, 0x01, 0x00, 0x00, 0x00)
      );
      return module instanceof WebAssembly.Module;
    }
    return false;
  } catch (e) {
    return false;
  }
}
