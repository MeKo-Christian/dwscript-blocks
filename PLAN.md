# Development Plan for DWScript Blocks

This document outlines the plan to bring the DWScript Blocks project from its current state to a feature-complete, robust, and user-friendly visual programming environment.

## Phase 1: Core Functionality and Bug Fixes

This phase focuses on fixing the most critical bugs and implementing the core mechanics of the visual programming editor.

-   [ ] **Fix Code Generation:**
    -   [ ] Implement recursive code generation in `codeGenerator.ts` to handle nested and connected blocks.
    -   [ ] Replace the `{CHILDREN_IF}` and `{CHILDREN_ELSE}` placeholders with the actual code from the corresponding branches.
    -   [ ] Ensure that the generated code is syntactically correct DWScript.
-   [ ] **Implement Real Snap Connections:**
    -   [ ] Use the `connections` array in `workspaceStore` to represent the block graph.
    -   [ ] Modify the `codeGenerator.ts` to generate code based on the block graph, not the visual position of the blocks.
-   [ ] **Refactor Drag and Drop:**
    -   [ ] Remove the custom drag and drop implementation in `PlacedBlockComponent.tsx`.
    -   [ ] Use `@dnd-kit` for all drag and drop operations to have a unified and consistent implementation.
-   [ ] **Fix Build Process:**
    -   [ ] Remove the redundant `yarn install` from the scripts in `package.json`.
-   [ ] **Update Dependencies:**
    -   [ ] Update `@types/react-router-dom` to the correct version.
-   [ ] **Unify `tsconfig.json`:**
    -   [ ] Enable strict mode in `tsconfig.app.json` and fix the resulting errors.
-   [ ] **Improve `README.md`:**
    -   [ ] Replace the generic Vite `README.md` in `dwscript-blocks/` with a more specific one that explains how to run and develop the application.

## Phase 2: Feature Implementation

This phase focuses on implementing the missing core features of the editor.

-   [ ] **Implement Undo/Redo:**
    -   [ ] Add a history of actions to the `workspaceStore`.
    -   [ ] Implement undo and redo actions that revert or re-apply changes to the workspace.
-   [ ] **Implement Block Copy/Paste:**
    -   [ ] Add actions to copy and paste blocks in the `workspaceStore`.
    -   [ ] Implement the UI for copying and pasting blocks.
-   [ ] **Implement Keyboard Shortcuts:**
    -   [ ] Add keyboard shortcuts for common actions like undo, redo, copy, paste, and delete.
-   [ ] **Improve WASM Integration:**
    -   [ ] Make the WASM path configurable.
    -   [ ] Improve the mock WASM instance to better simulate real-world scenarios.

## Phase 3: UI/UX and Polish

This phase focuses on improving the user experience and polishing the application.

-   [ ] **Improve Styling:**
    -   [ ] Make the "glassmorphism" effect more consistent across all components.
    -   [ ] Improve the overall look and feel of the application.
-   [ ] **Refactor Components:**
    -   [ ] Refactor large components like `App.tsx` into smaller, more manageable components.
-   [ ] **Improve State Management:**
    -   [ ] Consider splitting the `workspaceStore` into smaller stores as the application grows.
-   [ ] **Add a Tutorial:**
    -   [ ] Implement an interactive tutorial that guides new users through the application.
-   [ ] **Improve Error Handling:**
    -   [ ] Provide more user-friendly error messages.
    -   [ ] Add more robust error handling throughout the application.

## Phase 4: Documentation and Testing

This phase focuses on improving the documentation and adding tests to the application.

-   [ ] **Update Documentation:**
    -   [ ] Update the documentation in the `docs` folder to match the current state of the application.
    -   [ ] Add more detailed documentation for developers.
-   [ ] **Add Tests:**
    -   [ ] Add unit tests for the core components and utilities.
    -   [ ] Add integration tests for the main user flows.
