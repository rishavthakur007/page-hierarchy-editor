// app/components/HomeNode.jsx

'use client';

import { Handle, Position } from 'reactflow';
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import DraggableSection from './DraggableSection';

export default function HomeNode({ data }) {
  const sections = data.sections || [];

  // -------------------------------------------------------------------------
  // PREVENT REACT FLOW FROM PANNING WHEN INTERACTING WITH SECTIONS
  // -------------------------------------------------------------------------
  const handleMouseDown = (e) => {
    // Only prevent if clicking inside the sections container
    if (e.target.closest('.sections-container')) {
      e.stopPropagation();
    }
  };

  return (
    <div className="px-6 py-6 shadow-2xl rounded-xl bg-gradient-to-br from-blue-50 to-blue-100 border-4 border-blue-500 min-w-[300px]">
      <Handle
        type="target"
        position={Position.Top}
        className="w-4 h-4 !bg-blue-600"
      />
      
      {/* Header */}
      <div className="text-center mb-4">
        <h2 className="text-2xl font-bold text-blue-900">
          {data.label}
        </h2>
        <div className="text-sm text-blue-700 mt-1">
          Root Page • Level 1
        </div>
      </div>
      
      {/* Divider */}
      <div className="border-t-2 border-blue-300 mb-4"></div>
      
      {/* Draggable Sections */}
      <SortableContext
        items={sections.map(s => s.id)}
        strategy={verticalListSortingStrategy}
      >
        <div 
          className="space-y-2 nodrag nopan sections-container"  // ← Added nopan and sections-container
          onMouseDown={handleMouseDown}  // ← ADD THIS
        >
          {sections.map((section, index) => (
            <DraggableSection
              key={section.id}
              section={section}
              index={index}
            />
          ))}
        </div>
      </SortableContext>
      
      <Handle
        type="source"
        position={Position.Bottom}
        className="w-4 h-4 !bg-blue-600"
      />
    </div>
  );
}