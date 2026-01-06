// data/initialData.js

// =============================================================================
// NODES - These are all the pages in our website hierarchy
// =============================================================================

export const initialNodes = [
  // ---------------------------------------------------------------------------
  // LEVEL 1 - ROOT (Home Page)
  // ---------------------------------------------------------------------------
  { 
    id: 'home',
    data: { label: 'Home' },
    position: { x: 0, y: 0 },
    type: 'homeNode',
    level: 1,
    draggable: false,       // ← MUST BE HERE
    selectable: true,       // ← ADD THIS - Allows selection but not dragging
    connectable: false,     // ← ADD THIS - Prevents connecting new edges 
  },

  // ---------------------------------------------------------------------------
  // LEVEL 2 - MAIN PAGES (Children of Home)
  // ---------------------------------------------------------------------------
  { 
    id: 'about', 
    data: { label: 'About' }, 
    position: { x: 0, y: 0 }, 
    type: 'customNode',            // Regular custom node (just displays label)
    level: 2 
  },
  { 
    id: 'services', 
    data: { label: 'Services' }, 
    position: { x: 0, y: 0 }, 
    type: 'customNode', 
    level: 2 
  },
  { 
    id: 'blog', 
    data: { label: 'Blog' }, 
    position: { x: 0, y: 0 }, 
    type: 'customNode', 
    level: 2 
  },
  { 
    id: 'contact', 
    data: { label: 'Contact' }, 
    position: { x: 0, y: 0 }, 
    type: 'customNode', 
    level: 2 
  },
  
  // ---------------------------------------------------------------------------
  // LEVEL 3 - SUBPAGES (Children of Services)
  // ---------------------------------------------------------------------------
  { 
    id: 'service-detail-1', 
    data: { label: 'Service Detail 1' }, 
    position: { x: 0, y: 0 }, 
    type: 'customNode', 
    level: 3 
  },
  { 
    id: 'service-detail-2', 
    data: { label: 'Service Detail 2' }, 
    position: { x: 0, y: 0 }, 
    type: 'customNode', 
    level: 3 
  },
  // ---------------------------------------------------------------------------
  // LEVEL 3 - SUBPAGES (Children of Blog)
  // ---------------------------------------------------------------------------
  { 
    id: 'blog-post-1', 
    data: { label: 'Blog Post 1' }, 
    position: { x: 0, y: 0 }, 
    type: 'customNode', 
    level: 3 
  },
  { 
    id: 'blog-post-2', 
    data: { label: 'Blog Post 2' }, 
    position: { x: 0, y: 0 }, 
    type: 'customNode', 
    level: 3 
  },
  { 
    id: 'author-page', 
    data: { label: 'Author Page' }, 
    position: { x: 0, y: 0 }, 
    type: 'customNode', 
    level: 3 
  },
  // ---------------------------------------------------------------------------
  // LEVEL 3 - SUBPAGES (Children of Contact)
  // ---------------------------------------------------------------------------
  { 
    id: 'location-info', 
    data: { label: 'Location Info' }, 
    position: { x: 0, y: 0 }, 
    type: 'customNode', 
    level: 3 
  },
  { 
    id: 'support-page', 
    data: { label: 'Support Page' }, 
    position: { x: 0, y: 0 }, 
    type: 'customNode', 
    level: 3 
  },
];

// =============================================================================
// EDGES - These are the connections (lines) between pages
// =============================================================================
// Each edge connects a parent node (source) to a child node (target)

export const initialEdges = [
  // ---------------------------------------------------------------------------
  // HOME → LEVEL 2 PAGES
  // ---------------------------------------------------------------------------
  { 
    id: 'e-home-about',            // Unique ID for this connection
    source: 'home',                // Parent node ID
    target: 'about',               // Child node ID
    type: 'smoothstep',            // Line style (curved, smooth corners)
    animated: false                // Whether line should animate
  },
  { 
    id: 'e-home-services', 
    source: 'home', 
    target: 'services', 
    type: 'smoothstep' 
  },
  { 
    id: 'e-home-blog', 
    source: 'home', 
    target: 'blog', 
    type: 'smoothstep' 
  },
  { 
    id: 'e-home-contact', 
    source: 'home', 
    target: 'contact', 
    type: 'smoothstep' 
  },
  
  // ---------------------------------------------------------------------------
  // SERVICES → ITS SUBPAGES
  // ---------------------------------------------------------------------------
  { 
    id: 'e-services-detail1', 
    source: 'services', 
    target: 'service-detail-1', 
    type: 'smoothstep' 
  },
  { 
    id: 'e-services-detail2', 
    source: 'services', 
    target: 'service-detail-2', 
    type: 'smoothstep' 
  },
  
  // ---------------------------------------------------------------------------
  // BLOG → ITS SUBPAGES
  // ---------------------------------------------------------------------------
  { 
    id: 'e-blog-post1', 
    source: 'blog', 
    target: 'blog-post-1', 
    type: 'smoothstep' 
  },
  { 
    id: 'e-blog-post2', 
    source: 'blog', 
    target: 'blog-post-2', 
    type: 'smoothstep' 
  },
  { 
    id: 'e-blog-author', 
    source: 'blog', 
    target: 'author-page', 
    type: 'smoothstep' 
  },
  
  // ---------------------------------------------------------------------------
  // CONTACT → ITS SUBPAGES
  // ---------------------------------------------------------------------------
  { 
    id: 'e-contact-location', 
    source: 'contact', 
    target: 'location-info', 
    type: 'smoothstep' 
  },
  { 
    id: 'e-contact-support', 
    source: 'contact', 
    target: 'support-page', 
    type: 'smoothstep' 
  },
];

// =============================================================================
// HOME SECTIONS - These are the 5 draggable sections inside the Home node
// =============================================================================
// Users can drag and reorder these sections

export const defaultHomeSections = [
  { id: 'section-hero', name: 'Hero' },
  { id: 'section-features', name: 'Features' },
  { id: 'section-testimonials', name: 'Testimonials' },
  { id: 'section-cta', name: 'CTA' },
  { id: 'section-footer', name: 'Footer' },
];
