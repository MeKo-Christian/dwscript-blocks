# DWScript Blocks

A Scratch-like visual programming environment for DWScript, featuring drag-and-drop blocks, real-time code generation, and WebAssembly execution via go-dws.

> **⚠️ Experimental Research Project**  
> This is an experimental research project exploring visual programming paradigms with DWScript. It is not intended for production use, educational deployment, or any real-world applications. Use at your own risk—expect bugs, incomplete features, and potential data loss.

## Overview

This project provides a modern, block-based interface for creating and executing DWScript programs visually in the browser. Inspired by Scratch, it allows users to drag and drop programming blocks to build scripts, with automatic code generation and real-time WebAssembly execution. Built with React, TypeScript, and Vite, it combines DWScript's strongly-typed Object Pascal scripting with intuitive visual programming and sandboxed execution.

## Features

- **Block-Based Programming**: Drag-and-drop blocks organized by category (Events, Variables, Control Flow, Functions, etc.) for intuitive script creation
- **Visual Canvas**: Interactive workspace for arranging blocks with snap-to-grid alignment and connection validation
- **Real-Time Code Generation**: Automatic conversion of visual blocks to DWScript code with syntax highlighting
- **Live Code Preview**: Side panel displaying generated DWScript code for learning and debugging
- **WebAssembly Execution**: Fast, sandboxed execution using the go-dws WebAssembly port
- **Execution Console**: Real-time output, error reporting, and execution statistics
- **Responsive Design**: Works across desktop and mobile devices with touch support
- **Local Persistence**: Auto-saves work to browser storage
- **Glassmorphism UI**: Modern, layered design with subtle depth and neutral aesthetics

## Quick Start

1. **Prerequisites**: Node.js 18+, yarn berry (v4+)
2. **Install dependencies**: `yarn install`
3. **Start development server**: `yarn dev`
4. **Open browser**: Navigate to `http://localhost:5173`

## Project Structure

```bash
├── dwscript-blocks/          # Main React application
│   ├── src/
│   │   ├── components/       # UI components (blocks, canvas, palette, etc.)
│   │   ├── hooks/            # Custom React hooks
│   │   ├── lib/              # Utilities and helpers
│   │   ├── store/            # Zustand state management
│   │   ├── types/            # TypeScript definitions
│   │   └── utils/            # DWScript and WebAssembly utilities
│   ├── package.json
│   └── vite.config.ts
├── docs/                     # Documentation and research
│   ├── research.md           # Consolidated research findings
│   ├── technical-documentation.md
│   ├── design-specification.md
│   ├── content-structure-plan.md
│   ├── design-tokens.json
│   ├── interactive-tutorials.md
│   └── sample-projects.md
└── .github/
    └── copilot-instructions.md  # AI coding guidelines
```

## Documentation

- **[Research Synthesis](docs/research.md)**: Findings on DWScript, visual programming, and WebAssembly integration
- **[Technical Documentation](docs/technical-documentation.md)**: Architecture, performance, and implementation details
- **[Design Specification](docs/design-specification.md)**: UI/UX design principles, tokens, and component specs
- **[Content Structure Plan](docs/content-structure-plan.md)**: Interface zones and layout architecture
- **[Interactive Tutorials](docs/interactive-tutorials.md)**: Step-by-step lessons from basics to projects
- **[Sample Projects](docs/sample-projects.md)**: Example block arrangements with generated code

## Technology Stack

- **Frontend**: React 18, TypeScript, Vite
- **UI Components**: Radix UI (20+ components)
- **State Management**: Zustand
- **Drag & Drop**: @dnd-kit
- **Styling**: Tailwind CSS
- **Execution**: WebAssembly via go-dws
- **Build Tools**: Vite, ESLint, PostCSS
- **Package Manager**: Yarn Berry (v4+) with Plug'n'Play

## DWScript Features

DWScript brings modern Object Pascal scripting to the web with:

- Strong typing with type inference
- Design-by-contract (pre/postconditions)
- Object-oriented programming
- Functional programming support
- Automatic memory management
- Direct DOM and Web API integration

## Development

```bash
# Install dependencies
yarn install

# Start development server
yarn dev

# Build for production
yarn build

# Preview production build
yarn preview

# Run linting
yarn lint
```

## Contributing

This project explores the intersection of visual programming paradigms and DWScript's capabilities. The codebase includes comprehensive research documentation and follows modern React/TypeScript best practices. However, as an experimental project, contributions are not actively solicited.

## License

See individual component licenses. DWScript and go-dws maintain their respective licenses.</content>

