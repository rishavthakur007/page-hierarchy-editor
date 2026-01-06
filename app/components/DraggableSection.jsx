// app/components/DraggableSection.jsx

'use client';

import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';

export default function DraggableSection({ section, index }) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ 
    id: section.id
  });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
    cursor: isDragging ? 'grabbing' : 'grab',  // ← Changed cursor when dragging
  };

  // -------------------------------------------------------------------------
  // PREVENT REACT FLOW INTERFERENCE
  // -------------------------------------------------------------------------
  // Stop all mouse events from bubbling up to React Flow
  const handleMouseDown = (e) => {
    e.stopPropagation();  // Prevent React Flow from capturing this event
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onMouseDown={handleMouseDown}  // ← ADD THIS
      className="bg-white rounded-lg px-4 py-3 shadow-sm border border-blue-200 flex items-center gap-3 hover:shadow-md hover:border-blue-300 transition-all nodrag nopan"
    >
      {/* Drag handle icon */}
      <div className="text-gray-400 flex-shrink-0">
        <svg 
          className="w-4 h-4" 
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path 
            strokeLinecap="round" 
            strokeLinejoin="round" 
            strokeWidth={2} 
            d="M4 8h16M4 16h16" 
          />
        </svg>
      </div>
      
      {/* Section content */}
      <div className="flex-1 select-none">  {/* ← Added select-none to prevent text selection */}
        <span className="text-gray-500 text-sm font-medium">
          {index + 1}.
        </span>{' '}
        <span className="text-gray-800 font-semibold">
          {section.name}
        </span>
      </div>
      
      {/* Dragging indicator */}
      {isDragging && (
        <div className="text-xs text-blue-500 font-medium flex-shrink-0">
          Dragging...
        </div>
      )}
    </div>
  );
}