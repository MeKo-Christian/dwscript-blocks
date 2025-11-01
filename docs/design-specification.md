# Functional Specification - DWScript Blocks

**Version:** 1.0  
**Focus:** Solid, Working Visual Programming Tool  
**Target Audience:** Developers building a functional prototype  
**Last Updated:** 2025-11-01

---

## 1. Overview

DWScript Blocks is a Scratch-inspired visual programming environment for DWScript. The core goal is to provide a functional tool where users can drag blocks to build programs, generate DWScript code, and execute it via WebAssembly. This specification focuses on essential functionality over aesthetics—prioritizing reliability, usability, and completeness.

Key Requirements:

- **Block-Based Interface**: Intuitive drag-and-drop for non-programmers.
- **Code Generation**: Accurate translation of blocks to DWScript syntax.
- **Execution**: Reliable WebAssembly-based running of generated code.
- **Feedback**: Clear error messages and output display.
- **Persistence**: Save/load projects.

Avoid over-engineering: No complex animations, glassmorphism, or advanced themes. Use simple, functional UI with standard web components.

---

## 2. Core Components

### 2.1 Application Header

- **Purpose**: Global navigation and actions.
- **Elements**:
  - App title: "DWScript Blocks"
  - Project name: Editable field for saving projects.
  - Actions: New, Open, Save, Export (to DWScript file).
  - Run button: Compiles and executes the current block arrangement.
- **Functionality**: Basic file operations; no advanced sharing yet.

### 2.2 Block Palette

- **Purpose**: Library of draggable blocks.
- **Structure**: Collapsible categories (Events, Variables, Control Flow, etc.).
- **Functionality**:
  - Search/filter blocks.
  - Drag blocks to canvas.
  - Tooltips for block descriptions.

### 2.3 Block Canvas

- **Purpose**: Workspace for arranging blocks.
- **Functionality**:
  - Drag-and-drop placement.
  - Snap-to-grid for alignment.
  - Connection validation (e.g., data types match).
  - Zoom/pan for large programs.
  - Delete blocks (drag to trash or keypress).

### 2.4 Code Preview Panel

- **Purpose**: Display generated DWScript code.
- **Functionality**:
  - Real-time updates as blocks change.
  - Syntax highlighting.
  - Read-only; copy to clipboard.
  - Line numbers for debugging.

### 2.5 Execution Console

- **Purpose**: Show output and errors.
- **Functionality**:
  - Display program output.
  - Error messages with line references.
  - Clear button.
  - Auto-scroll to latest output.

---

## 3. Block System

### 3.1 Block Types

- **Hat Blocks**: Entry points (e.g., "Program Start").
- **Stack Blocks**: Commands (e.g., "Set Variable").
- **Reporter Blocks**: Values (e.g., "Variable Value").
- **Boolean Blocks**: Conditions (e.g., "x > 10").
- **C-Blocks**: Loops/conditionals with nested slots.

### 3.2 Categories

- Events: Triggers (e.g., button click).
- Variables: Declare, set, get.
- Control Flow: If/else, loops.
- Functions: Define/call functions.
- Operators: Math, logic.
- Classes/Objects: OOP constructs.
- Arrays: Array operations.
- WebAssembly: External calls.

### 3.3 Connections

- Shape-based: Male/female connectors prevent invalid links.
- Type checking: Ensure compatible data flows.
- Visual feedback: Highlight valid/invalid drops.

### 3.4 Block Editing

- Click to edit parameters (e.g., variable names).
- Double-click for inline editing.
- Context menus for delete/duplicate.

---

## 4. Code Generation

### 4.1 Mapping

- Each block maps to DWScript code snippet.
- Templates with placeholders for user inputs.
- Handle nesting (e.g., loops contain other blocks).

### 4.2 Validation

- Check for incomplete programs (e.g., missing connections).
- Type errors flagged before generation.

### 4.3 Output

- Clean, readable DWScript code.
- Comments for clarity.

---

## 5. Execution Integration

### 5.1 WebAssembly Setup

- Load go-dws WASM module.
- Initialize with callbacks for output/errors.

### 5.2 Running Code

- Compile generated DWScript to WASM.
- Execute and stream output to console.

### 5.3 Error Handling

- Compilation errors: Highlight problematic blocks.
- Runtime errors: Show stack traces.

---

## 6. Missing Features & Priorities

### 6.1 Critical Gaps

- **Block Logic**: Many components exist but lack full functionality (e.g., block connections don't generate code).
- **Code Generator**: Core logic for translating blocks to DWScript is incomplete.
- **WASM Integration**: Execution may not work end-to-end.
- **Persistence**: Save/load not implemented.
- **Testing**: No unit tests for components.

### 6.2 Implementation Priorities

1. **Basic Block Canvas**: Get drag-and-drop working with simple connections.
2. **Code Generation Engine**: Implement mapping for core blocks (variables, loops).
3. **Execution Pipeline**: Integrate WASM to run generated code.
4. **Error Feedback**: Add validation and debugging.
5. **Persistence**: Basic save/load.
6. **Polish**: UI refinements, but only after core works.

### 6.3 Avoid Over-Engineering

- No fancy animations or themes—focus on reliability.
- Keep UI simple: Standard buttons, lists, no custom glass effects.
- Prioritize functionality over visuals.

---

## 7. Layout & Responsiveness

### 7.1 Desktop Layout

- Header: Top.
- Palette: Left.
- Canvas: Center.
- Code/Console: Right (split).

### 7.2 Mobile

- Simplified: Tab-based panels.
- Touch-friendly blocks.

---

## 8. Accessibility & Usability

- Keyboard navigation for blocks.
- Screen reader support.
- Clear error messages.
- Simple, intuitive workflow.

---

This specification emphasizes building a solid tool. Strip away fluff and focus on making the core work. Update as implementation progresses.
