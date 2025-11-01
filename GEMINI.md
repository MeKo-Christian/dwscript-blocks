# Project Overview

This project is a web-based visual programming environment for the DWScript language, similar to Scratch. It allows users to create programs by dragging and dropping blocks, which are then translated into DWScript code and executed via a WebAssembly module.

**Main Technologies:**

*   **Frontend:** React, TypeScript, Vite
*   **Styling:** Tailwind CSS
*   **State Management:** Zustand
*   **Drag and Drop:** @dnd-kit/core
*   **Core Logic:** A DWScript engine compiled to WebAssembly (`dwscript.wasm`).

**Architecture:**

The application is a single-page application (SPA) built with React. The core functionality is centered around a `workspaceStore` (built with Zustand) that manages the state of the blocks, connections, and the DWScript WASM instance.

When blocks are added or moved on the canvas, the application generates DWScript code in real-time. This code can then be compiled and executed by the `dwscript.wasm` module, with the output displayed in a console.

The block system is designed to be extensible. Block definitions, including their appearance, parameters, and code templates, are defined in `src/data/blockDefinitions.ts`.

# Building and Running

**1. Install Dependencies:**

```bash
yarn install
```

**2. Run Development Server:**

```bash
yarn dev
```

This will start the Vite development server, and you can access the application at `http://localhost:5173`.

**3. Build for Production:**

```bash
yarn build
```

This will create a production-ready build in the `dist` directory.

**4. Linting:**

```bash
yarn lint
```

This will run ESLint to check for code quality and style issues.

# Development Conventions

*   **Coding Style:** The project follows standard React and TypeScript conventions, with a focus on functional components and hooks.
*   **State Management:** Global state is managed using Zustand. The main store is `src/store/workspaceStore.ts`.
*   **Component Structure:** Components are organized by feature under `src/components`.
*   **Extending Blocks:** To add new blocks, you need to:
    1.  Define the block in `src/data/blockDefinitions.ts`.
    2.  Implement the code generation logic for the block in `src/utils/codeGenerator.ts`.
    3.  Optionally, add any custom UI or logic for the block in the relevant components.
*   **WASM Integration:** The DWScript WASM module is loaded and managed in `src/utils/dwscriptWasm.ts`. The application gracefully handles cases where WASM is not supported by falling back to a mock implementation.
