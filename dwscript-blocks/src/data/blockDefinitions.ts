import { BlockDefinition, BlockType, ConnectionPoint } from '../types/blocks';

// Block color mapping from design tokens
const BLOCK_COLORS: Record<BlockType, string> = {
  events: '#8B5CF6',
  variables: '#F97316',
  control: '#EAB308',
  functions: '#3B82F6',
  operators: '#10B981',
  classes: '#EC4899',
  arrays: '#14B8A6',
  wasm: '#EF4444',
};

// Standard connection points for different block shapes
const STANDARD_CONNECTIONS = {
  hat: [
    { type: 'next' as const, id: 'next', x: 80, y: 40 }
  ],
  stack: [
    { type: 'previous' as const, id: 'previous', x: 80, y: 0 },
    { type: 'next' as const, id: 'next', x: 80, y: 40 }
  ],
  reporter: [
    { type: 'value' as const, id: 'output', x: 120, y: 20 }
  ],
  boolean: [
    { type: 'boolean' as const, id: 'output', x: 100, y: 20 }
  ],
  cBlock: [
    { type: 'previous' as const, id: 'previous', x: 80, y: 0 },
    { type: 'next' as const, id: 'next', x: 80, y: 80 },
    { type: 'statement' as const, id: 'statement', x: 40, y: 50 }
  ]
};

// Events category blocks
const eventsBlocks: BlockDefinition[] = [
  {
    id: 'program-start',
    category: 'events',
    label: 'Program Start',
    shape: 'hat',
    color: BLOCK_COLORS.events,
    code: '// Program entry point\nbegin\n{CHILDREN}\nend.',
    description: 'Start of the program',
    connections: STANDARD_CONNECTIONS.hat,
  },
  {
    id: 'on-timer',
    category: 'events',
    label: 'On Timer',
    shape: 'hat',
    color: BLOCK_COLORS.events,
    parameters: [
      { id: 'interval', name: 'interval (ms)', type: 'number', defaultValue: 1000 }
    ],
    description: 'Execute on timer interval',
    connections: STANDARD_CONNECTIONS.hat,
  },
];

// Variables category blocks
const variablesBlocks: BlockDefinition[] = [
  {
    id: 'declare-variable',
    category: 'variables',
    label: 'Declare variable',
    shape: 'stack',
    color: BLOCK_COLORS.variables,
    parameters: [
      { id: 'name', name: 'name', type: 'string', defaultValue: 'myVar' },
      { id: 'type', name: 'type', type: 'string', defaultValue: 'Integer' },
      { id: 'value', name: 'value', type: 'any', defaultValue: '0' },
    ],
    code: 'var {name}: {type} := {value};',
    description: 'Declare a new variable',
    connections: STANDARD_CONNECTIONS.stack,
  },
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
    description: 'Set variable value',
    connections: STANDARD_CONNECTIONS.stack,
  },
  {
    id: 'get-variable',
    category: 'variables',
    label: 'Get',
    shape: 'reporter',
    color: BLOCK_COLORS.variables,
    parameters: [
      { id: 'name', name: 'variable', type: 'string', defaultValue: 'myVar' },
    ],
    code: '{name}',
    description: 'Get variable value',
    connections: STANDARD_CONNECTIONS.reporter,
  },
];

// Control flow blocks
const controlBlocks: BlockDefinition[] = [
  {
    id: 'if-statement',
    category: 'control',
    label: 'If',
    shape: 'c-block',
    color: BLOCK_COLORS.control,
    parameters: [
      { id: 'condition', name: 'condition', type: 'boolean' },
    ],
    code: 'if {condition} then\nbegin\n{CHILDREN}\nend;',
    description: 'Conditional execution',
    connections: STANDARD_CONNECTIONS.cBlock,
  },
  {
    id: 'if-else-statement',
    category: 'control',
    label: 'If / Else',
    shape: 'c-block',
    color: BLOCK_COLORS.control,
    parameters: [
      { id: 'condition', name: 'condition', type: 'boolean' },
    ],
    code: 'if {condition} then\nbegin\n{CHILDREN_IF}\nend\nelse\nbegin\n{CHILDREN_ELSE}\nend;',
    description: 'Conditional with alternative',
    connections: STANDARD_CONNECTIONS.cBlock,
  },
  {
    id: 'for-loop',
    category: 'control',
    label: 'For loop',
    shape: 'c-block',
    color: BLOCK_COLORS.control,
    parameters: [
      { id: 'var', name: 'var', type: 'string', defaultValue: 'i' },
      { id: 'start', name: 'from', type: 'number', defaultValue: '1' },
      { id: 'end', name: 'to', type: 'number', defaultValue: '10' },
    ],
    code: 'for {var} := {start} to {end} do\nbegin\n{CHILDREN}\nend;',
    description: 'For loop iteration',
    connections: STANDARD_CONNECTIONS.cBlock,
  },
  {
    id: 'while-loop',
    category: 'control',
    label: 'While',
    shape: 'c-block',
    color: BLOCK_COLORS.control,
    parameters: [
      { id: 'condition', name: 'condition', type: 'boolean' },
    ],
    code: 'while {condition} do\nbegin\n{CHILDREN}\nend;',
    description: 'While loop',
    connections: STANDARD_CONNECTIONS.cBlock,
  },
  {
    id: 'repeat-until',
    category: 'control',
    label: 'Repeat until',
    shape: 'c-block',
    color: BLOCK_COLORS.control,
    parameters: [
      { id: 'condition', name: 'condition', type: 'boolean' },
    ],
    code: 'repeat\n{CHILDREN}\nuntil {condition};',
    description: 'Repeat until condition',
    connections: STANDARD_CONNECTIONS.cBlock,
  },
];

// Function blocks
const functionBlocks: BlockDefinition[] = [
  {
    id: 'define-function',
    category: 'functions',
    label: 'Define function',
    shape: 'hat',
    color: BLOCK_COLORS.functions,
    parameters: [
      { id: 'name', name: 'name', type: 'string', defaultValue: 'myFunction' },
      { id: 'params', name: 'params', type: 'string', defaultValue: '' },
      { id: 'returnType', name: 'returns', type: 'string', defaultValue: 'Integer' },
    ],
    code: 'function {name}({params}): {returnType};\nbegin\n{CHILDREN}\nend;',
    description: 'Define a function',
    connections: STANDARD_CONNECTIONS.hat,
  },
  {
    id: 'call-function',
    category: 'functions',
    label: 'Call function',
    shape: 'stack',
    color: BLOCK_COLORS.functions,
    parameters: [
      { id: 'name', name: 'function', type: 'string', defaultValue: 'myFunction' },
      { id: 'args', name: 'with', type: 'string', defaultValue: '' },
    ],
    code: '{name}({args});',
    description: 'Call a function',
    connections: STANDARD_CONNECTIONS.stack,
  },
  {
    id: 'return-value',
    category: 'functions',
    label: 'Return',
    shape: 'stack',
    color: BLOCK_COLORS.functions,
    parameters: [
      { id: 'value', name: 'value', type: 'any', defaultValue: '0' },
    ],
    code: 'Result := {value};',
    description: 'Return value from function',
    connections: STANDARD_CONNECTIONS.stack,
  },
];

// Operator blocks
const operatorBlocks: BlockDefinition[] = [
  {
    id: 'add',
    category: 'operators',
    label: '+',
    shape: 'reporter',
    color: BLOCK_COLORS.operators,
    parameters: [
      { id: 'left', name: 'left', type: 'number', defaultValue: '0' },
      { id: 'right', name: 'right', type: 'number', defaultValue: '0' },
    ],
    code: '({left} + {right})',
    description: 'Addition',
    connections: STANDARD_CONNECTIONS.reporter,
  },
  {
    id: 'subtract',
    category: 'operators',
    label: '-',
    shape: 'reporter',
    color: BLOCK_COLORS.operators,
    parameters: [
      { id: 'left', name: 'left', type: 'number', defaultValue: '0' },
      { id: 'right', name: 'right', type: 'number', defaultValue: '0' },
    ],
    code: '({left} - {right})',
    description: 'Subtraction',
    connections: STANDARD_CONNECTIONS.reporter,
  },
  {
    id: 'multiply',
    category: 'operators',
    label: '*',
    shape: 'reporter',
    color: BLOCK_COLORS.operators,
    parameters: [
      { id: 'left', name: 'left', type: 'number', defaultValue: '0' },
      { id: 'right', name: 'right', type: 'number', defaultValue: '0' },
    ],
    code: '({left} * {right})',
    description: 'Multiplication',
    connections: STANDARD_CONNECTIONS.reporter,
  },
  {
    id: 'divide',
    category: 'operators',
    label: '/',
    shape: 'reporter',
    color: BLOCK_COLORS.operators,
    parameters: [
      { id: 'left', name: 'left', type: 'number', defaultValue: '0' },
      { id: 'right', name: 'right', type: 'number', defaultValue: '1' },
    ],
    code: '({left} / {right})',
    description: 'Division',
    connections: STANDARD_CONNECTIONS.reporter,
  },
  {
    id: 'equals',
    category: 'operators',
    label: '=',
    shape: 'boolean',
    color: BLOCK_COLORS.operators,
    parameters: [
      { id: 'left', name: 'left', type: 'any', defaultValue: '0' },
      { id: 'right', name: 'right', type: 'any', defaultValue: '0' },
    ],
    code: '({left} = {right})',
    description: 'Equal comparison',
    connections: STANDARD_CONNECTIONS.boolean,
  },
  {
    id: 'greater-than',
    category: 'operators',
    label: '>',
    shape: 'boolean',
    color: BLOCK_COLORS.operators,
    parameters: [
      { id: 'left', name: 'left', type: 'number', defaultValue: '0' },
      { id: 'right', name: 'right', type: 'number', defaultValue: '0' },
    ],
    code: '({left} > {right})',
    description: 'Greater than comparison',
    connections: STANDARD_CONNECTIONS.boolean,
  },
  {
    id: 'less-than',
    category: 'operators',
    label: '<',
    shape: 'boolean',
    color: BLOCK_COLORS.operators,
    parameters: [
      { id: 'left', name: 'left', type: 'number', defaultValue: '0' },
      { id: 'right', name: 'right', type: 'number', defaultValue: '0' },
    ],
    code: '({left} < {right})',
    description: 'Less than comparison',
    connections: STANDARD_CONNECTIONS.boolean,
  },
  {
    id: 'and',
    category: 'operators',
    label: 'and',
    shape: 'boolean',
    color: BLOCK_COLORS.operators,
    parameters: [
      { id: 'left', name: 'left', type: 'boolean' },
      { id: 'right', name: 'right', type: 'boolean' },
    ],
    code: '({left} and {right})',
    description: 'Logical AND',
    connections: STANDARD_CONNECTIONS.boolean,
  },
  {
    id: 'or',
    category: 'operators',
    label: 'or',
    shape: 'boolean',
    color: BLOCK_COLORS.operators,
    parameters: [
      { id: 'left', name: 'left', type: 'boolean' },
      { id: 'right', name: 'right', type: 'boolean' },
    ],
    code: '({left} or {right})',
    description: 'Logical OR',
    connections: STANDARD_CONNECTIONS.boolean,
  },
  {
    id: 'random',
    category: 'operators',
    label: 'Random',
    shape: 'reporter',
    color: BLOCK_COLORS.operators,
    parameters: [
      { id: 'min', name: 'from', type: 'number', defaultValue: '1' },
      { id: 'max', name: 'to', type: 'number', defaultValue: '10' },
    ],
    code: 'Random({max} - {min} + 1) + {min}',
    description: 'Random number',
    connections: STANDARD_CONNECTIONS.reporter,
  },
];

// Classes blocks
const classBlocks: BlockDefinition[] = [
  {
    id: 'create-object',
    category: 'classes',
    label: 'Create object',
    shape: 'stack',
    color: BLOCK_COLORS.classes,
    parameters: [
      { id: 'class', name: 'class', type: 'string', defaultValue: 'MyClass' },
      { id: 'var', name: 'store in', type: 'string', defaultValue: 'obj' },
    ],
    code: 'var {var} := {class}.Create;',
    description: 'Create class instance',
    connections: STANDARD_CONNECTIONS.stack,
  },
  {
    id: 'call-method',
    category: 'classes',
    label: 'Call method',
    shape: 'stack',
    color: BLOCK_COLORS.classes,
    parameters: [
      { id: 'object', name: 'object', type: 'string', defaultValue: 'obj' },
      { id: 'method', name: 'method', type: 'string', defaultValue: 'DoSomething' },
      { id: 'args', name: 'with', type: 'string', defaultValue: '' },
    ],
    code: '{object}.{method}({args});',
    description: 'Call object method',
    connections: STANDARD_CONNECTIONS.stack,
  },
  {
    id: 'get-property',
    category: 'classes',
    label: 'Get property',
    shape: 'reporter',
    color: BLOCK_COLORS.classes,
    parameters: [
      { id: 'object', name: 'object', type: 'string', defaultValue: 'obj' },
      { id: 'property', name: 'property', type: 'string', defaultValue: 'Value' },
    ],
    code: '{object}.{property}',
    description: 'Get object property',
    connections: STANDARD_CONNECTIONS.reporter,
  },
];

// Arrays blocks
const arrayBlocks: BlockDefinition[] = [
  {
    id: 'create-array',
    category: 'arrays',
    label: 'Create array',
    shape: 'stack',
    color: BLOCK_COLORS.arrays,
    parameters: [
      { id: 'name', name: 'name', type: 'string', defaultValue: 'myArray' },
      { id: 'size', name: 'size', type: 'number', defaultValue: '10' },
      { id: 'type', name: 'of', type: 'string', defaultValue: 'Integer' },
    ],
    code: 'var {name} := new array[{size}] of {type};',
    description: 'Create new array',
    connections: STANDARD_CONNECTIONS.stack,
  },
  {
    id: 'get-item',
    category: 'arrays',
    label: 'Get item',
    shape: 'reporter',
    color: BLOCK_COLORS.arrays,
    parameters: [
      { id: 'array', name: 'array', type: 'string', defaultValue: 'myArray' },
      { id: 'index', name: 'at', type: 'number', defaultValue: '0' },
    ],
    code: '{array}[{index}]',
    description: 'Get array item',
    connections: STANDARD_CONNECTIONS.reporter,
  },
  {
    id: 'set-item',
    category: 'arrays',
    label: 'Set item',
    shape: 'stack',
    color: BLOCK_COLORS.arrays,
    parameters: [
      { id: 'array', name: 'array', type: 'string', defaultValue: 'myArray' },
      { id: 'index', name: 'at', type: 'number', defaultValue: '0' },
      { id: 'value', name: 'to', type: 'any', defaultValue: '0' },
    ],
    code: '{array}[{index}] := {value};',
    description: 'Set array item',
    connections: STANDARD_CONNECTIONS.stack,
  },
  {
    id: 'array-length',
    category: 'arrays',
    label: 'Array length',
    shape: 'reporter',
    color: BLOCK_COLORS.arrays,
    parameters: [
      { id: 'array', name: 'of', type: 'string', defaultValue: 'myArray' },
    ],
    code: 'Length({array})',
    description: 'Get array length',
    connections: STANDARD_CONNECTIONS.reporter,
  },
];

// Output blocks
const outputBlocks: BlockDefinition[] = [
  {
    id: 'print',
    category: 'wasm',
    label: 'Print',
    shape: 'stack',
    color: BLOCK_COLORS.wasm,
    parameters: [
      { id: 'value', name: 'value', type: 'any', defaultValue: 'Hello' },
    ],
    code: 'PrintLn({value});',
    description: 'Print to console',
    connections: STANDARD_CONNECTIONS.stack,
  },
  {
    id: 'show-message',
    category: 'wasm',
    label: 'Show message',
    shape: 'stack',
    color: BLOCK_COLORS.wasm,
    parameters: [
      { id: 'message', name: 'message', type: 'string', defaultValue: 'Hello World' },
    ],
    code: 'ShowMessage({message});',
    description: 'Show message dialog',
    connections: STANDARD_CONNECTIONS.stack,
  },
];

// All blocks combined
export const ALL_BLOCKS: BlockDefinition[] = [
  ...eventsBlocks,
  ...variablesBlocks,
  ...controlBlocks,
  ...functionBlocks,
  ...operatorBlocks,
  ...classBlocks,
  ...arrayBlocks,
  ...outputBlocks,
];

// Helper function to get block by ID
export function getBlockById(id: string): BlockDefinition | undefined {
  return ALL_BLOCKS.find(block => block.id === id);
}

// Get blocks by category
export function getBlocksByCategory(category: BlockType): BlockDefinition[] {
  return ALL_BLOCKS.filter(block => block.category === category);
}

// Get all categories
export function getAllCategories(): { type: BlockType; label: string; blocks: BlockDefinition[] }[] {
  return [
    { type: 'events', label: 'Events', blocks: eventsBlocks },
    { type: 'variables', label: 'Variables', blocks: variablesBlocks },
    { type: 'control', label: 'Control Flow', blocks: controlBlocks },
    { type: 'functions', label: 'Functions', blocks: functionBlocks },
    { type: 'operators', label: 'Operators', blocks: operatorBlocks },
    { type: 'classes', label: 'Classes', blocks: classBlocks },
    { type: 'arrays', label: 'Arrays', blocks: arrayBlocks },
    { type: 'wasm', label: 'Output', blocks: outputBlocks },
  ];
}