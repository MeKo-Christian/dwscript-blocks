# Content Structure Plan - DWScript Visual Programming Interface

## 1. Interface Overview

**Type:** Single-Page Application (SPA)
**Architecture:** Multi-panel workspace with distinct functional zones
**Reasoning:** Visual programming interfaces require simultaneous visibility of blocks, workspace, code, and execution—optimally served by a unified SPA with persistent panel layout.

---

## 2. Interface Zones and Component Breakdown

### Zone 1: Application Header (Top Bar)
**Purpose:** Global actions and project management
**Component Pattern:** Glass Navigation Bar Pattern

| Section | Component Pattern | Functionality | Visual Treatment |
|---------|------------------|---------------|------------------|
| Logo/Branding | Logo + App Title | "DWScript Blocks" branding | Left-aligned, 32-40px logo |
| Project Name | Editable Title Field | Current project name display/edit | Glass input field, center |
| Actions Toolbar | Icon Button Group | New, Open, Save, Export to WASM | Glass secondary buttons |
| Run Controls | Primary CTA Button | Compile & Run button | Solid accent button (right) |

---

### Zone 2: Block Palette (Left Sidebar)
**Purpose:** Categorized DWScript block library
**Component Pattern:** Scrollable Glass Panel with Accordion Categories

| Section | Component Pattern | Data Source | Visual Asset |
|---------|------------------|-------------|--------------|
| Search Bar | Glass Input Field | - | - |
| Category: Events | Collapsible Glass Panel | Block definitions: Program Start, Triggers | - |
| Category: Variables | Collapsible Glass Panel | Block definitions: Declare, Assign, Types (Integer, Float, String, Boolean) | - |
| Category: Control Flow | Collapsible Glass Panel | Block definitions: If/Else, For, While, Repeat, Case | - |
| Category: Functions | Collapsible Glass Panel | Block definitions: Function Call, Define Function, Return | - |
| Category: Operators | Collapsible Glass Panel | Block definitions: Math (+,-,*,/), Logic (AND, OR), Comparison (=, <, >) | - |
| Category: Classes/Objects | Collapsible Glass Panel | Block definitions: Create Object, Method Call, Property Access | - |
| Category: Arrays | Collapsible Glass Panel | Block definitions: Create Array, Index Access, Add, Length | - |
| Category: WebAssembly | Collapsible Glass Panel | Block definitions: External Function, FFI Call | - |

**Dimensions:** 280-320px width, full height, sticky position

---

### Zone 3: Block Workspace Canvas (Center-Left)
**Purpose:** Drag-and-drop block assembly area
**Component Pattern:** Interactive Canvas with Grid Background

| Section | Component Pattern | Data Source | Visual Asset |
|---------|------------------|-------------|--------------|
| Canvas Background | Glass Panel with Grid | - | - |
| Block Drop Zone | Interactive Area | - | - |
| Assembled Scripts | Block Stack Groups | User-created block combinations | - |
| Connection Points | Jigsaw Connectors | - | - |

**Dimensions:** Flexible width (40-50% of viewport), full height minus header

**Features:**
- Drag-and-drop from palette
- Snap-to-grid alignment
- Visual connection indicators
- Block deletion (drag to trash or delete key)
- Zoom controls (bottom-right corner)

---

### Zone 4: Code Preview Panel (Center-Right)
**Purpose:** Real-time generated DWScript code display
**Component Pattern:** Glass Code Display Panel

| Section | Component Pattern | Data Source | Visual Asset |
|---------|------------------|-------------|--------------|
| Panel Header | Glass Header Bar | "Generated DWScript Code" label | - |
| Code Editor | Syntax-Highlighted Display | Real-time block-to-code conversion | - |
| Line Numbers | Gutter Column | Auto-generated | - |
| Copy Button | Icon Button | Copy code to clipboard | - |

**Dimensions:** Flexible width (25-30% of viewport), 60% height

**Features:**
- Syntax highlighting (Object Pascal/DWScript)
- Read-only display (or optional live editing mode)
- Auto-scroll to changed lines
- Line highlighting for selected blocks

---

### Zone 5: Execution Console (Bottom-Right)
**Purpose:** WebAssembly compilation and runtime output
**Component Pattern:** Glass Console Panel

| Section | Component Pattern | Data Source | Visual Asset |
|---------|------------------|-------------|--------------|
| Console Header | Glass Header Bar | "WebAssembly Output" label + Clear button | - |
| Output Display | Monospace Text Area | WASM execution logs, print statements | - |
| Status Indicator | Badge Component | Compilation status (Success/Error) | - |
| Error Display | Error Message Cards | Compilation/runtime errors with line refs | - |

**Dimensions:** Flexible width (25-30% of viewport), 40% height

**Features:**
- Auto-scroll to latest output
- Color-coded messages (info, success, error, warning)
- Timestamp display
- Export log button

---

### Zone 6: Context Panel (Modal/Overlay)
**Purpose:** Block configuration and property editing
**Component Pattern:** Floating Glass Modal

| Section | Component Pattern | Trigger | Visual Asset |
|---------|------------------|---------|--------------|
| Block Properties | Glass Modal Card | Click on placed block | - |
| Parameter Inputs | Glass Input Fields | - | - |
| Type Selectors | Dropdown/Radio Groups | - | - |
| Help Text | Tooltip/Description | - | - |
| Apply/Cancel | Button Group | - | - |

**Dimensions:** 400-500px width, auto height, centered overlay

---

## 3. Block Visual System Structure

### Block Categories (Color-Coded)

| Category | Primary Color | Saturation | Example Blocks | Block Shape |
|----------|--------------|------------|----------------|-------------|
| Events | Purple (#8B5CF6) | 65% | "Program Start", "On Timer" | Hat block (rounded top) |
| Variables | Orange (#F97316) | 70% | "Set variable", "Get variable" | Reporter (rounded rectangle) |
| Control Flow | Yellow (#EAB308) | 65% | "If/Else", "For loop" | C-block (interior slot) |
| Functions | Blue (#3B82F6) | 65% | "Call function", "Define" | Stack block |
| Operators | Green (#10B981) | 60% | "+", "-", "AND", "OR" | Reporter (small) |
| Classes/Objects | Pink (#EC4899) | 60% | "new Object", "call method" | Stack block |
| Arrays | Teal (#14B8A6) | 60% | "Create array", "array[i]" | Reporter/Stack hybrid |
| WebAssembly | Red (#EF4444) | 55% | "FFI call", "Export function" | Stack block |

**Shape System:**
- **Hat blocks**: Rounded top notch (entry points)
- **Stack blocks**: Puzzle piece top/bottom connectors (commands)
- **Reporter blocks**: Rounded rectangles (return values)
- **Boolean blocks**: Hexagonal (conditional values)
- **C-blocks**: Interior slot for nested commands (loops/conditionals)

---

## 4. Layout Responsive Strategy

### Desktop (1920×1080 - Primary Target)
```
┌────────────────────────────────────────────────────────────────┐
│ Header (72px)                                                   │
├─────────────┬────────────────────────┬─────────────────────────┤
│             │                        │ Code Preview            │
│ Block       │   Block Canvas         │ (30%)                   │
│ Palette     │   (45%)                ├─────────────────────────┤
│ (280px)     │                        │ Console                 │
│             │                        │ (30%)                   │
└─────────────┴────────────────────────┴─────────────────────────┘
```

### Tablet (1024×768)
- Collapsible palette (hamburger menu)
- Canvas expands to 60%
- Code/Console stack vertically on right (30%)

### Mobile (768×1024 Portrait - Limited Support)
- Tab-based interface: Palette | Canvas | Code | Console
- One panel visible at a time
- Floating action buttons for mode switching

---

## 5. Content Analysis

**Information Density:** High
- 8 block categories, ~40-60 individual block types
- Multi-panel interface with simultaneous views
- Real-time code generation and compilation feedback

**Content Balance:**
- Interface elements: 70% (blocks, workspace, panels)
- Generated code: 15% (code preview)
- Execution feedback: 15% (console output)
- **Content Type:** Interface-heavy, highly interactive

**Visual Treatment Priority:**
1. Block color-coding (primary visual hierarchy)
2. Glass panel separation (zone definition)
3. Connection indicators (block snapping)
4. Syntax highlighting (code preview)
5. Status badges (execution feedback)

---

## 6. Interaction Patterns

### Primary Workflows

**Workflow 1: Build Program**
1. Search/browse palette → 2. Drag block to canvas → 3. Configure block properties → 4. Connect blocks → 5. View generated code

**Workflow 2: Execute Program**
1. Click "Run" button → 2. View compilation status → 3. Read console output → 4. Debug errors (if any)

**Workflow 3: Save/Export**
1. Edit project name → 2. Click "Save" → 3. Export to DWScript file or WASM module

### Secondary Workflows
- Block search and filter (palette)
- Zoom and pan canvas
- Copy generated code
- Clear console
- Undo/redo block placement

---

## 7. Accessibility Considerations

- **Keyboard navigation:** Tab through blocks, arrow keys to move
- **Screen reader:** Block descriptions read aloud
- **High contrast mode:** Fallback to solid backgrounds
- **Reduced motion:** Disable block animations
- **Touch targets:** 48×48px minimum for mobile

---

## 8. Technical Notes

**NOT specified in this plan (handled by Design Specification):**
- Exact color values (design tokens)
- Font sizes and weights (typography system)
- Spacing measurements (8pt grid)
- Animation timings (interaction layer)
- Shadow and blur values (glass effects)
- Component hover states (interaction design)

**Focus of this plan:**
- Interface zone structure
- Component patterns per zone
- Block category organization
- Layout architecture
- Workflow sequences
