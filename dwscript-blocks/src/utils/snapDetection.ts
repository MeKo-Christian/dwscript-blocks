import { PlacedBlock, ConnectionPoint, SnapResult, BlockDefinition } from '../types/blocks';
import { getBlockById } from '../data/blockDefinitions';

const SNAP_DISTANCE = 30; // Distance in pixels for snap detection

/**
 * Calculate distance between two points
 */
function distance(x1: number, y1: number, x2: number, y2: number): number {
  return Math.sqrt(Math.pow(x2 - x1, 2) + Math.pow(y2 - y1, 2));
}

/**
 * Get absolute position of a connection point on a placed block
 */
function getConnectionPosition(block: PlacedBlock, connection: ConnectionPoint): { x: number, y: number } {
  return {
    x: block.x + connection.x,
    y: block.y + connection.y,
  };
}

/**
 * Check if two connection types are compatible
 */
function areConnectionsCompatible(fromConnection: ConnectionPoint, toConnection: ConnectionPoint): boolean {
  // Basic compatibility rules for visual programming
  const compatibilityMap: Record<string, string[]> = {
    'next': ['previous'],
    'previous': ['next'],
    'value': ['value'],
    'boolean': ['boolean', 'value'],
    'statement': ['statement'],
  };

  const fromCompatible = compatibilityMap[fromConnection.type] || [];
  return fromCompatible.includes(toConnection.type);
}

/**
 * Find the best snap position for a dragging block
 */
export function findSnapPosition(
  draggingBlock: PlacedBlock,
  dragX: number,
  dragY: number,
  allBlocks: PlacedBlock[]
): SnapResult | null {
  const draggingDefinition = getBlockById(draggingBlock.blockId);
  if (!draggingDefinition?.connections) return null;

  let bestSnap: SnapResult | null = null;
  let minDistance = SNAP_DISTANCE;

  // Check against all other blocks
  for (const targetBlock of allBlocks) {
    if (targetBlock.instanceId === draggingBlock.instanceId) continue;

    const targetDefinition = getBlockById(targetBlock.blockId);
    if (!targetDefinition?.connections) continue;

    // Check all connection points on the dragging block
    for (const fromConnection of draggingDefinition.connections) {
      const fromPos = {
        x: dragX + fromConnection.x,
        y: dragY + fromConnection.y,
      };

      // Check all connection points on the target block
      for (const toConnection of targetDefinition.connections) {
        if (!areConnectionsCompatible(fromConnection, toConnection)) continue;

        const toPos = getConnectionPosition(targetBlock, toConnection);
        const dist = distance(fromPos.x, fromPos.y, toPos.x, toPos.y);

        if (dist < minDistance) {
          // Calculate snap position (where dragging block should be positioned)
          const snapX = targetBlock.x + toConnection.x - fromConnection.x;
          const snapY = targetBlock.y + toConnection.y - fromConnection.y;

          bestSnap = {
            canSnap: true,
            snapX,
            snapY,
            targetBlock,
            connectionFrom: fromConnection,
            connectionTo: toConnection,
          };
          minDistance = dist;
        }
      }
    }
  }

  return bestSnap;
}

/**
 * Get visual indicators for connection points while dragging
 */
export function getConnectionIndicators(
  draggingBlock: PlacedBlock,
  dragX: number,
  dragY: number,
  allBlocks: PlacedBlock[]
): Array<{ x: number, y: number, canConnect: boolean, block: PlacedBlock, connection: ConnectionPoint }> {
  const indicators: Array<{ x: number, y: number, canConnect: boolean, block: PlacedBlock, connection: ConnectionPoint }> = [];
  const draggingDefinition = getBlockById(draggingBlock.blockId);
  
  if (!draggingDefinition?.connections) return indicators;

  for (const targetBlock of allBlocks) {
    if (targetBlock.instanceId === draggingBlock.instanceId) continue;

    const targetDefinition = getBlockById(targetBlock.blockId);
    if (!targetDefinition?.connections) continue;

    for (const connection of targetDefinition.connections) {
      const pos = getConnectionPosition(targetBlock, connection);
      
      // Check if any connection on dragging block is compatible
      const canConnect = draggingDefinition.connections.some(fromConn => 
        areConnectionsCompatible(fromConn, connection)
      );

      indicators.push({
        x: pos.x,
        y: pos.y,
        canConnect,
        block: targetBlock,
        connection,
      });
    }
  }

  return indicators;
}