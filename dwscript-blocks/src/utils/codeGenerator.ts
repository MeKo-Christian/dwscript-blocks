import { PlacedBlock } from '../types/blocks';
import { getBlockById } from '../data/blockDefinitions';

/**
 * Generate DWScript code from placed blocks
 */
export function generateCode(blocks: PlacedBlock[]): string {
  // Find the entry point (hat block)
  const entryBlock = blocks.find(block => {
    const def = getBlockById(block.blockId);
    return def?.shape === 'hat' && def?.id === 'program_start';
  });
  
  if (!entryBlock) {
    return '// No program start block found\n// Add a "Program Start" block to begin';
  }
  
  // Generate code starting from entry point
  const code = generateBlockCode(entryBlock, blocks, 0);
  
  return code || '// Empty program\n// Add blocks to create your program';
}

/**
 * Generate code for a single block and its children
 */
function generateBlockCode(
  block: PlacedBlock,
  allBlocks: PlacedBlock[],
  indentLevel: number
): string {
  const definition = getBlockById(block.blockId);
  
  if (!definition || !definition.code) {
    return '';
  }
  
  const indent = '  '.repeat(indentLevel);
  let code = definition.code;
  
  // Replace parameters
  if (definition.parameters) {
    for (const param of definition.parameters) {
      const value = block.parameters[param.id];
      const placeholder = `{${param.id}}`;
      
      // Format the value based on type
      let formattedValue: string;
      if (param.type === 'string') {
        formattedValue = `'${value || param.defaultValue || ''}'`;
      } else {
        formattedValue = String(value ?? param.defaultValue ?? '');
      }
      
      code = code.replace(new RegExp(placeholder, 'g'), formattedValue);
    }
  }
  
  // Handle children (for C-blocks)
  if (block.children && block.children.length > 0) {
    const childrenCode = block.children
      .map(child => generateBlockCode(child, allBlocks, indentLevel + 1))
      .filter(c => c)
      .join('\n');
    
    code = code.replace('{CHILDREN}', childrenCode || '  // Empty block');
  } else {
    code = code.replace('{CHILDREN}', '  // Empty block');
  }
  
  // Handle if/else blocks
  code = code.replace('{CHILDREN_IF}', '  // If branch');
  code = code.replace('{CHILDREN_ELSE}', '  // Else branch');
  
  // Add indentation to each line
  const lines = code.split('\n');
  return lines.map(line => indent + line).join('\n');
}

/**
 * Find blocks that connect to a given block (for stack-based execution)
 */
export function findConnectedBlocks(
  block: PlacedBlock,
  allBlocks: PlacedBlock[]
): PlacedBlock[] {
  const connected: PlacedBlock[] = [];
  const definition = getBlockById(block.blockId);
  
  if (!definition) return connected;
  
  // For stack blocks, find blocks directly below
  if (definition.shape === 'stack' || definition.shape === 'c-block') {
    const blocksBelow = allBlocks.filter(
      b => b.x === block.x && b.y > block.y && b.y < block.y + 100
    );
    
    if (blocksBelow.length > 0) {
      // Sort by Y position and get the closest one
      const closest = blocksBelow.sort((a, b) => a.y - b.y)[0];
      connected.push(closest);
      
      // Recursively find more connected blocks
      connected.push(...findConnectedBlocks(closest, allBlocks));
    }
  }
  
  return connected;
}

/**
 * Validate block connections and parameters
 */
export function validateBlocks(blocks: PlacedBlock[]): string[] {
  const errors: string[] = [];
  
  // Check for entry point
  const hasEntryPoint = blocks.some(block => {
    const def = getBlockById(block.blockId);
    return def?.shape === 'hat';
  });
  
  if (blocks.length > 0 && !hasEntryPoint) {
    errors.push('No entry point found. Add a hat block (e.g., "Program Start")');
  }
  
  // Validate parameters
  blocks.forEach(block => {
    const definition = getBlockById(block.blockId);
    
    if (definition?.parameters) {
      definition.parameters.forEach(param => {
        if (param.type === 'number') {
          const value = block.parameters[param.id];
          if (value !== undefined && isNaN(Number(value))) {
            errors.push(
              `Block "${definition.label}": Parameter "${param.name}" must be a number`
            );
          }
        }
      });
    }
  });
  
  return errors;
}
