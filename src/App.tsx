import { useMemo } from "react";
import { DetailPanel } from "./components/DetailPanel";
import { GraphCanvas } from "./components/GraphCanvas";
import { Sidebar } from "./components/Sidebar";
import { economicGraph } from "./data/economicGraph";
import { useGraphStore } from "./store/graphStore";
import type { EconomicNode } from "./types/graph";
import {
  buildVisibleEconomicGraph,
  countDataset,
} from "./utils/graphTransforms";
import { findCompanyByName } from "./utils/search";

const nodeLabelById = new Map(
  economicGraph.nodes.map((node) => [node.id, node.label]),
);

function App() {
  const {
    expandedCategoryIds,
    filters,
    selectedNodeId,
    selectedEdgeId,
    searchMessage,
    focusRequest,
    toggleCategory,
    setCategoryVisibility,
    setRelationshipTypeVisibility,
    setMoneyFlowBucketVisibility,
    setShowCompanyLevel,
    selectNode,
    selectEdge,
    revealCompany,
    setSearchMessage,
    resetGraph,
  } = useGraphStore();

  const visibleGraph = useMemo(
    () => buildVisibleEconomicGraph(economicGraph, expandedCategoryIds, filters),
    [expandedCategoryIds, filters],
  );

  const selectedNode = useMemo(
    () =>
      selectedNodeId
        ? economicGraph.nodes.find((node) => node.id === selectedNodeId) ?? null
        : null,
    [selectedNodeId],
  );

  const selectedEdge = useMemo(
    () =>
      selectedEdgeId
        ? economicGraph.edges.find((edge) => edge.id === selectedEdgeId) ?? null
        : null,
    [selectedEdgeId],
  );

  const datasetCounts = useMemo(() => countDataset(economicGraph), []);
  const visibleCounts = useMemo(
    () => ({
      nodes: visibleGraph.nodes.length,
      edges: visibleGraph.edges.length,
      companies: visibleGraph.nodes.filter((node) => node.type === "company").length,
    }),
    [visibleGraph],
  );

  const handleSearch = (query: string) => {
    const company = findCompanyByName(economicGraph.nodes, query);

    if (!query.trim()) {
      setSearchMessage("Type a company name from the MVP dataset.");
      return;
    }

    if (!company) {
      setSearchMessage(
        "Company not found in MVP dataset. Future version will analyze and add it automatically.",
      );
      return;
    }

    revealCompany(company);
  };

  const handleNodeClick = (node: EconomicNode) => {
    if (node.type === "company") {
      selectNode(node.id);
      return;
    }

    toggleCategory(node.id);
  };

  return (
    <div className="flex min-h-screen flex-col overflow-hidden text-slate-100 lg:h-screen lg:flex-row">
      <Sidebar
        filters={filters}
        searchMessage={searchMessage}
        visibleCounts={visibleCounts}
        datasetCounts={datasetCounts}
        onSearch={handleSearch}
        onReset={resetGraph}
        onCategoryVisibilityChange={setCategoryVisibility}
        onRelationshipVisibilityChange={setRelationshipTypeVisibility}
        onMoneyBucketVisibilityChange={setMoneyFlowBucketVisibility}
        onCompanyLevelChange={setShowCompanyLevel}
      />

      <GraphCanvas
        dataset={economicGraph}
        visibleGraph={visibleGraph}
        selectedNodeId={selectedNodeId}
        selectedEdgeId={selectedEdgeId}
        focusRequest={focusRequest}
        expandedCategoryIds={expandedCategoryIds}
        onNodeClick={handleNodeClick}
        onEdgeClick={(edge) => selectEdge(edge.id)}
      />

      <DetailPanel
        node={selectedNode}
        edge={selectedEdge}
        getNodeLabel={(nodeId) => nodeLabelById.get(nodeId) ?? nodeId}
      />
    </div>
  );
}

export default App;
