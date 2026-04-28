import { useEffect, useMemo } from "react";
import {
  Background,
  BackgroundVariant,
  Controls,
  MarkerType,
  MiniMap,
  Panel,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  type Edge,
  type Node,
} from "@xyflow/react";
import type {
  EconomicEdge,
  EconomicGraphDataset,
  EconomicNode,
  VisibleEconomicGraph,
} from "../types/graph";
import { moneyBucketLabels } from "../utils/format";
import { getLayoutPosition, getPrimaryCategoryId } from "../utils/graphTransforms";
import {
  getEdgeColorByRelationshipType,
  getEdgeWidthByMoneyFlow,
  getNodeBorderColor,
  getNodeColorByCategory,
  getNodeSizeByCompanyImportance,
} from "../utils/visualMappings";

type GraphCanvasProps = {
  dataset: EconomicGraphDataset;
  visibleGraph: VisibleEconomicGraph;
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
  focusRequest: { nodeId: string; nonce: number } | null;
  expandedCategoryIds: string[];
  onNodeClick: (node: EconomicNode) => void;
  onEdgeClick: (edge: EconomicEdge) => void;
};

type FlowNodeData = {
  economicNode: EconomicNode;
  label: string;
};

type FlowEdgeData = {
  economicEdge: EconomicEdge;
};

export function GraphCanvas(props: GraphCanvasProps) {
  return (
    <ReactFlowProvider>
      <FlowSurface {...props} />
    </ReactFlowProvider>
  );
}

function FlowSurface({
  dataset,
  visibleGraph,
  selectedNodeId,
  selectedEdgeId,
  focusRequest,
  expandedCategoryIds,
  onNodeClick,
  onEdgeClick,
}: GraphCanvasProps) {
  const reactFlow = useReactFlow();
  const expandedSet = useMemo(
    () => new Set(expandedCategoryIds),
    [expandedCategoryIds],
  );

  const nodes = useMemo<Node<FlowNodeData>[]>(() => {
    return visibleGraph.nodes.map((node) =>
      toReactFlowNode(node, dataset.nodes, selectedNodeId, expandedSet),
    );
  }, [dataset.nodes, expandedSet, selectedNodeId, visibleGraph.nodes]);

  const edges = useMemo<Edge<FlowEdgeData>[]>(() => {
    return visibleGraph.edges.map((edge) => toReactFlowEdge(edge, selectedEdgeId));
  }, [selectedEdgeId, visibleGraph.edges]);

  useEffect(() => {
    if (!focusRequest) {
      return;
    }

    const focusedNode = nodes.find((node) => node.id === focusRequest.nodeId);
    if (!focusedNode) {
      return;
    }

    const width =
      typeof focusedNode.style?.width === "number" ? focusedNode.style.width : 180;
    const height =
      typeof focusedNode.style?.minHeight === "number"
        ? focusedNode.style.minHeight
        : 70;

    window.requestAnimationFrame(() => {
      reactFlow.setCenter(
        focusedNode.position.x + width / 2,
        focusedNode.position.y + height / 2,
        {
          zoom: 1.25,
          duration: 650,
        },
      );
    });
  }, [focusRequest, nodes, reactFlow]);

  return (
    <main className="relative h-[70vh] min-h-[620px] flex-1 overflow-hidden bg-night lg:h-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodeClick={(_, node) => onNodeClick(node.data.economicNode)}
        onEdgeClick={(_, edge) => onEdgeClick(edge.data!.economicEdge)}
        fitView
        minZoom={0.18}
        maxZoom={2.25}
        nodesDraggable
        nodesConnectable={false}
        elementsSelectable
        proOptions={{ hideAttribution: true }}
      >
        <Background
          variant={BackgroundVariant.Dots}
          gap={22}
          size={1.1}
          color="rgba(148, 163, 184, 0.2)"
        />
        <Controls position="bottom-right" />
        <MiniMap
          position="bottom-left"
          nodeColor={(node) => {
            const economicNode = node.data?.economicNode as EconomicNode | undefined;
            return getNodeColorByCategory(
              economicNode?.categoryIds?.[0] ?? economicNode?.id,
            );
          }}
          maskColor="rgba(7, 16, 20, 0.68)"
          pannable
          zoomable
        />
        <Panel position="top-right">
          <button
            type="button"
            onClick={() => reactFlow.fitView({ duration: 500, padding: 0.18 })}
            className="rounded-2xl border border-white/10 bg-slate-950/80 px-4 py-2 text-sm font-bold text-slate-100 shadow-glow backdrop-blur transition hover:border-teal-300/70 hover:bg-teal-300/10"
          >
            Fit view
          </button>
        </Panel>
        <Panel position="top-left">
          <div className="max-w-sm rounded-3xl border border-white/10 bg-slate-950/75 p-4 text-sm text-slate-300 shadow-glow backdrop-blur">
            <p className="font-semibold text-slate-50">Graph hint</p>
            <p className="mt-1 leading-relaxed">
              Click categories to expand or collapse company nodes. Edge width
              means estimated annual money flow, not moral certainty.
            </p>
          </div>
        </Panel>
      </ReactFlow>
    </main>
  );
}

function toReactFlowNode(
  node: EconomicNode,
  allNodes: EconomicNode[],
  selectedNodeId: string | null,
  expandedCategoryIds: Set<string>,
): Node<FlowNodeData> {
  const position = getLayoutPosition(node, allNodes);
  const primaryCategory = getPrimaryCategoryId(node);
  const color = getNodeBorderColor(node);
  const size = getNodeSizeByCompanyImportance(node);
  const isSelected = node.id === selectedNodeId;
  const isExpanded =
    node.type !== "company" && expandedCategoryIds.has(node.id);
  const categoryBadge =
    node.type === "company"
      ? node.marketRole?.[0] ?? node.category ?? "company"
      : isExpanded
        ? "expanded"
        : node.type.replace("_", " ");

  return {
    id: node.id,
    position,
    data: {
      economicNode: node,
      label: `${node.label}\n${categoryBadge}`,
    },
    style: {
      width: size.width,
      minHeight: size.minHeight,
      whiteSpace: "pre-line",
      borderRadius: node.type === "company" ? 20 : 26,
      border: `2px solid ${isSelected ? "#fef08a" : `${color}88`}`,
      background:
        node.type === "company"
          ? `linear-gradient(145deg, rgba(15, 23, 42, 0.96), ${getNodeColorByCategory(primaryCategory)}24)`
          : `linear-gradient(145deg, ${getNodeColorByCategory(node.id)}44, rgba(15, 23, 42, 0.96))`,
      color: "#f8fafc",
      boxShadow: isSelected
        ? `0 0 0 4px ${color}33, 0 18px 42px rgba(0,0,0,0.34)`
        : "0 12px 34px rgba(0,0,0,0.28)",
      fontFamily: "Space Grotesk, Manrope, sans-serif",
      fontSize: size.fontSize,
      fontWeight: 700,
      letterSpacing: "-0.015em",
      padding: "12px 14px",
    },
    className: isSelected ? "selected-node" : undefined,
    ariaLabel: node.label,
    type: "default",
    zIndex: isSelected ? 40 : node.type === "company" ? 20 : 10,
    selected: isSelected,
    selectable: true,
  };
}

function toReactFlowEdge(
  edge: EconomicEdge,
  selectedEdgeId: string | null,
): Edge<FlowEdgeData> {
  const color = getEdgeColorByRelationshipType(edge.relationshipType);
  const isSelected = edge.id === selectedEdgeId;

  return {
    id: edge.id,
    source: edge.source,
    target: edge.target,
    type: "smoothstep",
    animated: edge.moneyFlowBucket === "very_high" || isSelected,
    label: moneyBucketLabels[edge.moneyFlowBucket],
    data: {
      economicEdge: edge,
    },
    markerEnd: {
      type: MarkerType.ArrowClosed,
      color,
      width: 18,
      height: 18,
    },
    style: {
      stroke: color,
      strokeWidth: getEdgeWidthByMoneyFlow(edge.moneyFlowBucket) + (isSelected ? 1.8 : 0),
      opacity: isSelected ? 1 : 0.74,
    },
    labelStyle: {
      fill: "#d7f7ef",
      fontWeight: 700,
      fontSize: 11,
    },
    labelBgStyle: {
      fill: "rgba(7, 16, 20, 0.86)",
      stroke: "rgba(255,255,255,0.16)",
      strokeWidth: 1,
    },
    labelBgPadding: [8, 4],
    labelBgBorderRadius: 8,
    zIndex: isSelected ? 30 : 1,
  };
}
