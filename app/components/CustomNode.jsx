// app/components/CustomNode.jsx

import { Handle, Position } from 'reactflow';

// =============================================================================
// CUSTOM NODE COMPONENT
// =============================================================================
// This is a simple node that displays a page name (About, Services, Blog, etc.)
// It shows connection handles (dots) where edges can connect

export default function CustomNode({ data }) {
  // 'data' prop contains: { label: 'About', level: 2 } or { label: 'Services', level: 2 }, etc.
  
  // ---------------------------------------------------------------------------
  // DETERMINE COLORS BASED ON LEVEL
  // ---------------------------------------------------------------------------
  // Different colors for Level 2 and Level 3 nodes
  const isLevel2 = data.level === 2;
  const isLevel3 = data.level === 3;
  
  // Color classes based on level
  const borderColor = isLevel2 ? 'border-purple-400' : 'border-green-400';
  const handleColor = isLevel2 ? '!bg-purple-500' : '!bg-green-500';
  const levelBadgeColor = isLevel2 ? 'text-purple-600' : 'text-green-600';
  
  return (
    <div className={`px-6 py-4 shadow-lg rounded-lg bg-white border-2 ${borderColor} min-w-[200px]`}>
      {/* -----------------------------------------------------------------------
          TOP HANDLE - Where parent nodes connect TO this node
          This is the INPUT connection point
      ----------------------------------------------------------------------- */}
      <Handle
        type="target"              
        position={Position.Top}    
        className={`w-3 h-3 ${handleColor}`}
      />
      
      {/* -----------------------------------------------------------------------
          NODE CONTENT - Display the page name
      ----------------------------------------------------------------------- */}
      <div className="flex flex-col items-center">
        {/* Page name text */}
        <div className="text-lg font-semibold text-gray-800">
          {data.label}
        </div>
        
        {/* Level badge - now shows correct level */}
        <div className={`text-xs ${levelBadgeColor} mt-1 font-medium`}>
          Level {data.level}
        </div>
      </div>
      
      {/* -----------------------------------------------------------------------
          BOTTOM HANDLE - Where this node connects TO child nodes
          This is the OUTPUT connection point
      ----------------------------------------------------------------------- */}
      <Handle
        type="source"              
        position={Position.Bottom} 
        className={`w-3 h-3 ${handleColor}`}
      />
    </div>
  );
}