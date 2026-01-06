"use client";

import { useCallback, useMemo, useState } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
} from "reactflow";
import "reactflow/dist/style.css";

// DndKit imports
import {
  DndContext,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { arrayMove } from "@dnd-kit/sortable";

// Component imports
import CustomNode from "./CustomNode";
import HomeNode from "./HomeNode";
import ControlPanel from "./ControlPanel";

// Utility imports
import { getLayoutedElements } from "@/lib/layoutUtils";
import {
  initialNodes,
  initialEdges,
  defaultHomeSections,
} from "@/data/initialData";
import {
  saveToLocalStorage,
  loadFromLocalStorage,
  exportAsJSON,
} from "@/lib/storageUtils";

export default function HierarchyFlow() {
  // ---------------------------------------------------------------------------
  // STATE MANAGEMENT
  // ---------------------------------------------------------------------------
  const [homeSections, setHomeSections] = useState(defaultHomeSections);

  // ---------------------------------------------------------------------------
  // PREPARE NODES WITH SECTIONS
  // ---------------------------------------------------------------------------
  const nodesWithSections = useMemo(() => {
    return initialNodes.map((node) => {
      if (node.id === "home") {
        return {
          ...node,
          data: {
            ...node.data,
            sections: homeSections,
            level: node.level,
          },
        };
      }
      return {
        ...node,
        data: {
          ...node.data,
          level: node.level,
        },
      };
    });
  }, [homeSections]);

  // ---------------------------------------------------------------------------
  // APPLY DAGRE LAYOUT
  // ---------------------------------------------------------------------------
  const { nodes: layoutedNodes, edges: layoutedEdges } = useMemo(() => {
    return getLayoutedElements(nodesWithSections, initialEdges, "TB");
  }, [nodesWithSections]);

  // ---------------------------------------------------------------------------
  // REACT FLOW STATE HOOKS
  // ---------------------------------------------------------------------------
  const [nodes, setNodes, onNodesChange] = useNodesState(layoutedNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(layoutedEdges);

  // ---------------------------------------------------------------------------
  // DRAG-DROP SENSORS
  // ---------------------------------------------------------------------------
  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  );

  // ---------------------------------------------------------------------------
  // DRAG END HANDLER
  // ---------------------------------------------------------------------------
  const handleDragEnd = useCallback((event) => {
    const { active, over } = event;

    if (active.id !== over?.id) {
      setHomeSections((items) => {
        const oldIndex = items.findIndex((item) => item.id === active.id);
        const newIndex = items.findIndex((item) => item.id === over.id);
        return arrayMove(items, oldIndex, newIndex);
      });
    }
  }, []);

  // ---------------------------------------------------------------------------
  // SAVE HANDLER
  // ---------------------------------------------------------------------------
  const handleSave = useCallback(() => {
    return saveToLocalStorage(homeSections);
  }, [homeSections]);

  // ---------------------------------------------------------------------------
  // LOAD HANDLER
  // ---------------------------------------------------------------------------
  const handleLoad = useCallback(() => {
    const loadedSections = loadFromLocalStorage();

    if (loadedSections) {
      setHomeSections(loadedSections);
      return true;
    }

    return false;
  }, []);

  // ---------------------------------------------------------------------------
  // EXPORT HANDLER (NOW AFTER nodes/edges ARE DECLARED)
  // ---------------------------------------------------------------------------
  const handleExport = useCallback(() => {
    return exportAsJSON(homeSections, nodes, edges);
  }, [homeSections, nodes, edges]);

  // ---------------------------------------------------------------------------
  // DEFINE CUSTOM NODE TYPES
  // ---------------------------------------------------------------------------
  const nodeTypes = useMemo(
    () => ({
      customNode: CustomNode,
      homeNode: HomeNode,
    }),
    []
  );

  // ---------------------------------------------------------------------------
  // RENDER
  // ---------------------------------------------------------------------------
  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
    >
      <div className="w-full h-screen bg-gray-50 relative">
        <ControlPanel
          onSave={handleSave}
          onLoad={handleLoad}
          onExport={handleExport}
        />

        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          nodeTypes={nodeTypes}
          nodesDraggable={false} // ← ADD THIS - Disables dragging for ALL nodes
          elementsSelectable={true} // ← ADD THIS - Still allows selection
          fitView
          fitViewOptions={{
            padding: 0.2,
          }}
          minZoom={0.1}
          maxZoom={1.5}
          defaultEdgeOptions={{
            type: "smoothstep",
            animated: false,
            style: {
              stroke: "#94a3b8",
              strokeWidth: 2,
            },
          }}
        >
          <Background color="#cbd5e1" gap={16} size={1} />
          <Controls
            showInteractive={false}
            className="bg-white rounded-lg shadow-lg"
          />
          <MiniMap
            nodeColor={(node) => {
              if (node.data.level === 1) return "#3b82f6";
              if (node.data.level === 2) return "#a855f7";
              if (node.data.level === 3) return "#10b981";
              return "#gray";
            }}
            nodeStrokeWidth={3}
            className="bg-white rounded-lg shadow-lg"
          />
        </ReactFlow>
      </div>
    </DndContext>
  );
}
