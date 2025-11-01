# DWScript Visual Programming Interface - AI Coding Guidelines

## Project Overview

This is a React-based visual programming environment for DWScript (Delphi Web Script) that compiles visual block-based programs to WebAssembly. Users drag-and-drop blocks to create programs that execute via the go-dws WebAssembly runtime.

## Architecture Overview

- **Frontend**: React 18 + TypeScript + Vite with extensive Radix UI components
- **State Management**: Zustand store managing blocks, connections, code generation, and WASM integration
- **Block System**: Visual programming with 8 categories (events, variables, control, functions, operators, classes, arrays, output)
- **Code Generation**: Transforms visual blocks into DWScript code using template strings
- **Execution**: WebAssembly integration with go-dws runtime, fallback to mock implementation
- **UI**: Drag-and-drop canvas with snap detection, collapsible palette, real-time code preview

## Critical Developer Workflows

### Package Management

- **Always use yarn** with the latest version
- All scripts include automatic dependency installation
- Never run `npm install` or `pnpm install` directly

### Development Commands

```bash
yarn dev        # Start dev server (includes install)
yarn build:prod # Production build (includes install + cleanup)
yarn lint       # ESLint check (includes install)
```

### WebAssembly Setup

- WASM files (`dwscript.wasm`, `wasm_exec.js`) must be in `public/` directory
- Download from: https://cwbudde.github.io/go-dws/wasm/
- Mock implementation provides fallback when WASM unavailable

## Project-Specific Patterns

### Block Definitions (`src/data/blockDefinitions.ts`)

- Blocks defined with `id`, `category`, `shape`, `color`, `parameters`, `code` template
- Code templates use `{parameterName}` syntax for substitution
- Shapes: `hat` (entry points), `stack` (regular), `reporter` (values), `boolean`, `c-block` (containers)
- Categories map to specific colors and icons

Example block definition:

```typescript
{
  id: 'set-variable',
  category: 'variables',
  label: 'Set',
  shape: 'stack',
  color: BLOCK_COLORS.variables,
  parameters: [
    { id: 'name', name: 'variable', type: 'string', defaultValue: 'myVar' },
    { id: 'value', name: 'to', type: 'any', defaultValue: '0' },
  ],
  code: '{name} := {value};',
  connections: STANDARD_CONNECTIONS.stack,
}
```

### State Management (`src/store/workspaceStore.ts`)

- Zustand store with actions for blocks, connections, WASM integration
- Block operations: `addBlock`, `updateBlock`, `removeBlock`, `selectBlock`
- Connection management: `addConnection`, `removeConnection`, `removeConnectionsForBlock`
- WASM lifecycle: `initializeDWScript`, `compileDWScript`
- Console integration with execution output

### Code Generation (`src/utils/codeGenerator.ts`)

- Finds entry point (hat block with `program_start` id)
- Recursively generates code from connected blocks
- Parameter substitution in templates
- Handles nested blocks (`{CHILDREN}`) and control structures

### Snap Detection (`src/utils/snapDetection.ts`)

- Visual connection system with 30px snap distance
- Compatible connection types: `next`↔`previous`, `value`↔`value`, `boolean`↔`boolean`
- Returns snap position and connection metadata

### WASM Integration (`src/utils/dwscriptWasm.ts`)

- Wraps go-dws WebAssembly API
- Event-driven: `onOutput`, `onError`, `onInput` callbacks
- Compile-once/run-many pattern for performance
- Mock implementation for development/testing

## Component Patterns

### Block Components

- `BlockPaletteItem`: Draggable palette items with double-click to add
- `PlacedBlockComponent`: Canvas blocks with drag handles and connection points
- Visual feedback for dragging, snapping, and selection

### Layout Components

- `BlockCanvas`: Main canvas with zoom, grid, drop zones, connection indicators
- `BlockPalette`: Collapsible categorized palette with search
- `Header`: Menu bar with new/save/load/run/download actions

### UI Patterns

- Extensive Radix UI usage (`@radix-ui/*` packages)
- Glass morphism design with `glass-panel` CSS classes
- Tailwind CSS with custom design tokens
- Responsive design with `use-mobile` hook

## Integration Points

### External Dependencies

- **go-dws**: WebAssembly DWScript runtime (https://github.com/CWBudde/go-dws)
- **@dnd-kit**: Drag-and-drop functionality
- **Radix UI**: Complete component library (20+ packages)
- **Zustand**: State management
- **Tailwind CSS**: Styling with custom config

### File Formats

- **Project files**: `.dwsblocks` JSON format with blocks, metadata, timestamp
- **Code export**: `.dws` DWScript source files
- **Complete package**: ZIP download with runnable webapp

### Build System

- Vite with React plugin and source identifier (dev mode)
- TypeScript with strict settings and path aliases (`@/*`)
- ESLint with React hooks and refresh plugins
- PostCSS with Tailwind and Autoprefixer

## Common Tasks

### Adding New Blocks

1. Add definition to `src/data/blockDefinitions.ts`
2. Include appropriate `connections` for snap behavior
3. Test code generation and execution
4. Update palette if new category needed

### Modifying Block Behavior

1. Update block definition parameters or code template
2. Test parameter validation in `validateBlocks()`
3. Verify code generation produces valid DWScript
4. Test execution in both WASM and mock modes

### UI Changes

1. Use existing Radix UI components when possible
2. Follow glass morphism design patterns
3. Test responsive behavior with mobile hook
4. Ensure accessibility with Radix components

### WASM Integration

1. Test with both real WASM and mock implementation
2. Handle async initialization and error states
3. Implement proper cleanup in component unmount
4. Provide user feedback for loading/compilation states

## Error Handling Patterns

### WASM Errors

- Check `wasmLoaded` and `wasmError` states
- Provide fallback UI when WASM unavailable
- Show compilation errors with line/column information
- Handle execution timeouts gracefully

### Block Validation

- Use `validateBlocks()` before compilation
- Check for entry points and parameter types
- Show clear error messages in console
- Prevent invalid connections at UI level

### File Operations

- Handle JSON parse errors for project loading
- Validate block data structure on import
- Provide user feedback for save/load operations
- Use try/catch for all file I/O

## Performance Considerations

### Rendering

- Virtualize block rendering if canvas becomes large
- Debounce code generation during rapid changes
- Batch UI updates during execution
- Use React.memo for expensive components

### WASM

- Reuse compiled programs when possible
- Dispose instances to prevent memory leaks
- Cache WASM module for repeated loads
- Optimize bundle size with proper imports

### State Updates

- Use Zustand selectors to prevent unnecessary re-renders
- Batch multiple state changes when possible
- Avoid deep object updates in block parameters
- Profile state update performance with large programs

## Testing Approach

### Manual Testing

- Test block connections and snapping behavior
- Verify code generation for all block types
- Test WASM compilation and execution
- Check responsive design on different screen sizes

### Development Testing

- Use mock DWScript for fast iteration
- Test error handling with invalid blocks
- Verify project save/load roundtrips
- Check console output formatting

### Integration Testing

- Test with real WASM module
- Verify download package creation
- Test cross-browser compatibility
- Validate accessibility features

## Deployment Notes

### WebAssembly Files

- Must be served with correct MIME types
- Enable gzip compression for size reduction
- Set appropriate cache headers
- Handle CORS if served from different domain

### Build Optimization

- Use production build for deployment
- Enable Vite optimizations
- Minimize bundle size with tree shaking
- Test loading performance on target networks

### Educational Use

- Designed for computer science education
- Includes complete source code download
- Provides setup scripts and documentation
- Supports both student and instructor workflows
