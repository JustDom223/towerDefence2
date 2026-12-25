import { MapData } from '../config/MapTypes';

export const MAPS: MapData[] = [
    {
        name: 'Level One',
        nodes: [
            { id: 'A', x: 0, y: 20, type: 'spawn' }, // Start
            { id: 'B', x: 80, y: 20 },
            { id: 'C', x: 80, y: 50 },
            { id: 'D', x: 20, y: 50 },
            { id: 'E', x: 20, y: 80 },
            { id: 'F', x: 40, y: 80 },
            { id: 'G', x: 20, y: 100, type: 'end' }, // End
        ],
        edges: [
            { from: 'A', to: 'B', type: 'line' },
            { from: 'B', to: 'C', type: 'line' },
            { from: 'C', to: 'D', type: 'line' },
            { from: 'D', to: 'E', type: 'line' },
            { from: 'E', to: 'F', type: 'line' },
            { from: 'F', to: 'G', type: 'line' },
        ],
    },
    {
        name: 'Level Two',//Spiral
        nodes: [
            { id: 'A', x: 0, y: 20, type: 'spawn' }, // Start
            { id: 'B', x: 90, y: 20 },
            { id: 'C', x: 90, y: 90 },
            { id: 'D', x: 10, y: 90 },
            { id: 'E', x: 10, y: 30 },
            { id: 'F', x: 80, y: 30 },
            { id: 'G', x: 80, y: 80, type: 'end' }, // End
        ],
        edges: [
            { from: 'A', to: 'B', type: 'line' },
            { from: 'B', to: 'C', type: 'line' },
            { from: 'C', to: 'D', type: 'line' },
            { from: 'D', to: 'E', type: 'line' },
            { from: 'E', to: 'F', type: 'line' },
            { from: 'F', to: 'G', type: 'line' },
        ],
    },
    {
        name: 'Zig and Zag',
        nodes: [
            { id: 'A', x: 100, y: 50, type: 'spawn' }, // Start at right center
            { id: 'B', x: 90, y: 50 },
            { id: 'C', x: 90, y: 40 },
            { id: 'D', x: 80, y: 40 },
            { id: 'E', x: 80, y: 60 },
            { id: 'F', x: 70, y: 60 },
            { id: 'G', x: 70, y: 30 },
            { id: 'H', x: 60, y: 30 },
            { id: 'I', x: 60, y: 70 },
            { id: 'J', x: 50, y: 70 },
            { id: 'K', x: 50, y: 20 },
            { id: 'L', x: 40, y: 20 },
            { id: 'M', x: 40, y: 80 },
            { id: 'N', x: 30, y: 80 },
            { id: 'O', x: 30, y: 10 },
            { id: 'P', x: 20, y: 10 },
            { id: 'Q', x: 20, y: 90 },
            { id: 'R', x: 10, y: 90, type: 'end' }, // End at left center
        ],
        edges: [
            { from: 'A', to: 'B', type: 'line' },
            { from: 'B', to: 'C', type: 'line' },
            { from: 'C', to: 'D', type: 'line' },
            { from: 'D', to: 'E', type: 'line' },
            { from: 'E', to: 'F', type: 'line' },
            { from: 'F', to: 'G', type: 'line' },
            { from: 'G', to: 'H', type: 'line' },
            { from: 'H', to: 'I', type: 'line' },
            { from: 'I', to: 'J', type: 'line' },
            { from: 'J', to: 'K', type: 'line' },
            { from: 'K', to: 'L', type: 'line' },
            { from: 'L', to: 'M', type: 'line' },
            { from: 'M', to: 'N', type: 'line' },
            { from: 'N', to: 'O', type: 'line' },
            { from: 'O', to: 'P', type: 'line' },
            { from: 'P', to: 'Q', type: 'line' },
            { from: 'Q', to: 'R', type: 'line' },
        ],
    },
];

function validateMap(map: MapData): boolean {
    const nodeIds = new Set(map.nodes.map((node) => node.id));
    for (const edge of map.edges) {
        if (!nodeIds.has(edge.from) || !nodeIds.has(edge.to)) {
            console.error(
                `Invalid edge in map "${map.name}": ${edge.from} -> ${edge.to}`
            );
            return false;
        }
    }
    return true;
}

// Validate all maps during development
MAPS.forEach((map) => {
    if (!validateMap(map)) {
        console.error(`Map "${map.name}" failed validation.`);
    }
});

export default MAPS;
