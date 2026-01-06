// lib/layoutUtils.js

import dagre from 'dagre';

// =============================================================================
// DAGRE LAYOUT FUNCTION
// =============================================================================
// This function takes nodes and edges, calculates their positions using Dagre,
// and returns them with updated x,y coordinates for a tree layout

export const getLayoutedElements = (nodes, edges, direction = 'TB') => {
  // Create a new Dagre graph instance
  const dagreGraph = new dagre.graphlib.Graph();
  
  // Set default graph properties
  dagreGraph.setDefaultEdgeLabel(() => ({}));
  
  // ---------------------------------------------------------------------------
  // GRAPH CONFIGURATION
  // ---------------------------------------------------------------------------
  dagreGraph.setGraph({ 
    rankdir: direction,        // 'TB' = Top to Bottom, 'LR' = Left to Right
    nodesep: 100,              // Horizontal space between nodes (in pixels)
    ranksep: 150,              // Vertical space between levels (in pixels)
    edgesep: 50,               // Space between edges
    marginx: 50,               // Left/right margin
    marginy: 50,               // Top/bottom margin
  });

  // ---------------------------------------------------------------------------
  // ADD NODES TO DAGRE GRAPH
  // ---------------------------------------------------------------------------
  // Loop through each node and tell Dagre its dimensions
  nodes.forEach((node) => {
    // Define node dimensions based on its type
    let nodeWidth = 200;       // Default width
    let nodeHeight = 80;       // Default height
    
    // Home node is bigger because it contains sections
    if (node.type === 'homeNode') {
      nodeWidth = 300;
      nodeHeight = 350;        // Taller to fit 5 sections inside
    }
    
    // Add this node to Dagre's graph with its dimensions
    dagreGraph.setNode(node.id, { 
      width: nodeWidth, 
      height: nodeHeight 
    });
  });

  // ---------------------------------------------------------------------------
  // ADD EDGES TO DAGRE GRAPH
  // ---------------------------------------------------------------------------
  // Loop through each edge and tell Dagre about the connections
  edges.forEach((edge) => {
    dagreGraph.setEdge(edge.source, edge.target);
  });

  // ---------------------------------------------------------------------------
  // RUN DAGRE LAYOUT ALGORITHM
  // ---------------------------------------------------------------------------
  // This is where the magic happens! Dagre calculates optimal positions
  dagre.layout(dagreGraph);

  // ---------------------------------------------------------------------------
  // UPDATE NODES WITH CALCULATED POSITIONS
  // ---------------------------------------------------------------------------
  // Get the calculated positions from Dagre and apply them to our nodes
  const layoutedNodes = nodes.map((node) => {
    // Get the position Dagre calculated for this node
    const nodeWithPosition = dagreGraph.node(node.id);
    
    // Dagre gives us the CENTER position, but React Flow uses TOP-LEFT
    // So we need to adjust by subtracting half the width/height
    const nodeWidth = node.type === 'homeNode' ? 300 : 200;
    const nodeHeight = node.type === 'homeNode' ? 350 : 80;
    
    return {
      ...node,                              // Keep all existing node properties
      position: {
        x: nodeWithPosition.x - nodeWidth / 2,   // Adjust to top-left corner
        y: nodeWithPosition.y - nodeHeight / 2,  // Adjust to top-left corner
      },
    };
  });

  // Return both the positioned nodes and the original edges
  return { 
    nodes: layoutedNodes, 
    edges 
  };
};