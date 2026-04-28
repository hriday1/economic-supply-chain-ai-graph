import type {
  EconomicGraphDataset,
  EconomicNode,
  GraphFilters,
  VisibleEconomicGraph,
} from "../types/graph";

export const categoryPositions: Record<string, { x: number; y: number }> = {
  semiconductors: { x: 0, y: 0 },
  "chip-design": { x: -330, y: -190 },
  "semiconductor-equipment": { x: -20, y: -250 },
  "chip-manufacturing": { x: 300, y: -180 },
  memory: { x: 420, y: 70 },
  "hardware-devices": { x: 620, y: 280 },
  "data-centers": { x: 230, y: 330 },
  "cloud-infrastructure": { x: -60, y: 520 },
  "tech-platforms": { x: -390, y: 390 },
  "ai-labs-infrastructure": { x: -610, y: 110 },
  "enterprise-software": { x: -760, y: 430 },
  "robotics-automation": { x: 730, y: -50 },
  "consumer-demand": { x: 260, y: 690 },
  "industrial-demand": { x: 850, y: 400 },
  "government-defense-demand": { x: -680, y: 710 },
};

export function getPrimaryCategoryId(node: EconomicNode) {
  return node.categoryIds?.[0] ?? node.id;
}

export function getCompanyCategoryIds(node: EconomicNode) {
  if (node.type !== "company") {
    return [];
  }

  return node.categoryIds ?? [];
}

export function getCompaniesForCategory(
  nodes: EconomicNode[],
  categoryId: string,
) {
  return nodes.filter(
    (node) =>
      node.type === "company" && getCompanyCategoryIds(node).includes(categoryId),
  );
}

export function buildVisibleEconomicGraph(
  dataset: EconomicGraphDataset,
  expandedCategoryIds: string[],
  filters: GraphFilters,
): VisibleEconomicGraph {
  const expandedSet = new Set(expandedCategoryIds);
  const visibleCategorySet = new Set(filters.visibleCategoryIds);
  const relationshipSet = new Set(filters.relationshipTypes);
  const moneySet = new Set(filters.moneyFlowBuckets);

  const visibleNodes = dataset.nodes.filter((node) => {
    if (node.type !== "company") {
      return visibleCategorySet.has(node.id);
    }

    const categoryIds = getCompanyCategoryIds(node);
    const passesSectorFilter = categoryIds.some((id) => visibleCategorySet.has(id));
    const isExpanded = categoryIds.some((id) => expandedSet.has(id));

    return passesSectorFilter && (filters.showCompanyLevel || isExpanded);
  });

  const visibleNodeIds = new Set(visibleNodes.map((node) => node.id));

  const visibleEdges = dataset.edges.filter((edge) => {
    return (
      visibleNodeIds.has(edge.source) &&
      visibleNodeIds.has(edge.target) &&
      relationshipSet.has(edge.relationshipType) &&
      moneySet.has(edge.moneyFlowBucket)
    );
  });

  return {
    nodes: visibleNodes,
    edges: visibleEdges,
  };
}

export function getLayoutPosition(node: EconomicNode, allNodes: EconomicNode[]) {
  if (node.type !== "company") {
    return categoryPositions[node.id] ?? { x: 0, y: 0 };
  }

  const primaryCategory = getPrimaryCategoryId(node);
  const categoryCenter = categoryPositions[primaryCategory] ?? { x: 0, y: 0 };
  const siblings = getCompaniesForCategory(allNodes, primaryCategory);
  const siblingIndex = Math.max(
    siblings.findIndex((sibling) => sibling.id === node.id),
    0,
  );
  const count = Math.max(siblings.length, 1);
  const angle = (Math.PI * 2 * siblingIndex) / count;
  const ring = count > 12 ? 340 : 270;
  const offset = siblingIndex % 2 === 0 ? 0 : 46;

  return {
    x: categoryCenter.x + Math.cos(angle) * (ring + offset),
    y: categoryCenter.y + Math.sin(angle) * (ring + offset),
  };
}

export function countDataset(dataset: EconomicGraphDataset) {
  return {
    categories: dataset.nodes.filter((node) => node.type !== "company").length,
    companies: dataset.nodes.filter((node) => node.type === "company").length,
    edges: dataset.edges.length,
  };
}
