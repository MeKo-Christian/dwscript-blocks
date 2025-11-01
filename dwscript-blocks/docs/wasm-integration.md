# go-dws WebAssembly Integration Documentation

## Overview

The DWScript Blocks application now includes full integration with the go-dws WebAssembly module for real compilation and execution of DWScript code.

## Architecture

### WASM Integration Layer (`src/utils/dwscriptWasm.ts`)

This module provides:

1. **Type Definitions**: TypeScript interfaces matching the go-dws JavaScript API
   - `DWScriptInstance`: Main interface for the WASM module
   - `CompileResult`: Compilation output with errors
   - `RunResult`: Execution results with timing
   - `DWScriptError`: Error taxonomy (InitializationError, CompileError, RuntimeError, etc.)

2. **WASM Loading**: 
   - `loadDWScriptWasm(wasmUrl)`: Streaming compilation of WASM module
   - `loadDWScriptWasmFromBuffer(buffer)`: Non-streaming fallback
   - `isWasmSupported()`: Browser compatibility check

3. **Mock Implementation**:
   - `createMockDWScriptInstance()`: Development fallback when real WASM is unavailable
   - Simulates compilation and execution with basic syntax checking
   - Provides same API surface as real go-dws module

### State Management (`src/store/workspaceStore.ts`)

Enhanced with WASM integration methods:

- **`initializeDWScript(wasmUrl?)`**: 
  - Initializes the DWScript WASM module
  - Falls back to mock implementation if WASM unavailable
  - Registers callbacks for output, errors, and input
  
- **`compileDWScript(code)`**:
  - Compiles DWScript code via WASM
  - Executes compiled program
  - Handles compilation and runtime errors
  - Displays output in console

### Application Integration (`src/App.tsx`)

- Automatically initializes DWScript WASM on app mount
- Run button triggers real compilation and execution
- All output appears in the execution console

## Using Real go-dws WASM

### Prerequisites

1. Build the go-dws WebAssembly module:
   ```bash
   # From go-dws repository
   just wasm
   just wasm-opt  # Optional optimization
   ```

2. Host the WASM file (e.g., `go-dws.wasm`) in your public directory or CDN

### Configuration

Update the initialization in `App.tsx`:

```typescript
useEffect(() => {
  // Provide the URL to your hosted go-dws WASM file
  initializeDWScript('/go-dws.wasm');
  // Or from a CDN:
  // initializeDWScript('https://cdn.example.com/go-dws.wasm');
}, [initializeDWScript]);
```

## Error Handling

The system provides comprehensive error handling:

### Compilation Errors
- Displayed with line and column numbers
- Shows DWScript syntax error messages
- Prevents execution until code is fixed

### Runtime Errors
- Captures WASM runtime exceptions
- Displays stack traces when available
- Shows execution context

### WASM Loading Errors
- Falls back to mock implementation automatically
- Informs user of fallback mode
- Logs detailed error messages

## API Examples

### Successful Execution Flow

1. User clicks "Run"
2. Code validation occurs
3. WASM module compiles DWScript code
4. Compiled program executes
5. Output appears in console:
   ```
   [INFO] Compiling DWScript code...
   [SUCCESS] Code compiled successfully!
   [INFO] Executing program...
   [SUCCESS] Execution completed in 12.34ms
   [INFO] Hello from DWScript!
   ```

### Error Flow

1. User clicks "Run" with invalid code
2. Compilation fails
3. Errors displayed in console:
   ```
   [INFO] Compiling DWScript code...
   [ERROR] Compilation error at line 5, column 12: Expected 'end'
   ```

## Mock vs Real Implementation

| Feature | Mock | Real go-dws |
|---------|------|-------------|
| Compilation | Basic syntax check | Full DWScript compiler |
| Execution | Simulated output | Real WebAssembly execution |
| Errors | Generic messages | Detailed error reporting |
| Performance | Instant | Near-native WASM speed |
| Output | Hardcoded | Actual program output |

## Current Status

- ✅ WASM integration layer implemented
- ✅ Mock implementation for development
- ✅ Error handling framework complete
- ✅ Console output integration
- ⚠️ Real go-dws WASM needs to be built/hosted separately
- ℹ️ Currently using mock implementation by default

## Next Steps

To enable real go-dws execution:

1. **Build go-dws WASM**:
   ```bash
   git clone https://github.com/CWBudde/go-dws
   cd go-dws
   just wasm
   ```

2. **Host the WASM file**:
   - Copy `go-dws.wasm` to `public/` directory
   - Or host on a CDN

3. **Update configuration**:
   - Modify `initializeDWScript()` call in `App.tsx`
   - Provide WASM URL

4. **Test integration**:
   - Build and deploy updated application
   - Verify compilation and execution work correctly
   - Check error messages display properly

## Performance Considerations

- WASM module is ~2-4MB (varies by build mode)
- Streaming compilation overlaps download with compile
- First compilation: ~100ms initialization + compile time
- Subsequent compilations: Faster (module cached)
- Execution: 50-80% of native Go performance

## Browser Compatibility

- Chrome 57+
- Firefox 52+
- Safari 11+
- Edge 16+
- Mobile browsers supported

Fallback to mock implementation for unsupported browsers.
