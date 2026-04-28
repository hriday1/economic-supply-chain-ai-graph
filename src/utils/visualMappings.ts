import type {
  EconomicNode,
  MoneyFlowBucket,
  RelationshipType,
} from "../types/graph";

const categoryColors: Record<string, string> = {
  semiconductors: "#38bdf8",
  "tech-platforms": "#22c55e",
  "ai-labs-infrastructure": "#f59e0b",
  "hardware-devices": "#fb7185",
  "robotics-automation": "#a78bfa",
  "cloud-infrastructure": "#14b8a6",
  "chip-manufacturing": "#60a5fa",
  "chip-design": "#818cf8",
  "semiconductor-equipment": "#f97316",
  memory: "#06b6d4",
  "data-centers": "#2dd4bf",
  "enterprise-software": "#84cc16",
  "consumer-demand": "#facc15",
  "industrial-demand": "#e879f9",
  "government-defense-demand": "#f43f5e",
};

const relationshipColors: Record<RelationshipType, string> = {
  supplies_to: "#38bdf8",
  buys_from: "#64748b",
  manufactures_for: "#fb7185",
  designs_for: "#818cf8",
  cloud_provider_for: "#14b8a6",
  compute_provider_for: "#22c55e",
  chips_used_by: "#f97316",
  software_used_by: "#84cc16",
  capital_equipment_for: "#f59e0b",
  demand_from: "#facc15",
  invests_in: "#e879f9",
  strategic_partner: "#a78bfa",
  customer_of: "#cbd5e1",
};

export function getEdgeWidthByMoneyFlow(bucket: MoneyFlowBucket) {
  switch (bucket) {
    case "very_high":
      return 6;
    case "high":
      return 4.5;
    case "medium":
      return 3;
    case "low":
      return 1.8;
    case "unknown":
      return 1.4;
    default:
      return 2;
  }
}

export function getEdgeColorByRelationshipType(type: RelationshipType) {
  return relationshipColors[type] ?? "#94a3b8";
}

export function getNodeColorByCategory(categoryId?: string) {
  if (!categoryId) {
    return "#94a3b8";
  }

  return categoryColors[categoryId] ?? "#94a3b8";
}

export function getNodeSizeByCompanyImportance(node: EconomicNode) {
  if (node.type !== "company") {
    return {
      width: node.type === "category" ? 230 : 205,
      minHeight: node.type === "demand_source" ? 88 : 76,
      fontSize: node.type === "category" ? 16 : 14,
    };
  }

  const revenue = node.revenueEstimateUsd ?? 0;

  if (revenue >= 100_000_000_000) {
    return { width: 210, minHeight: 78, fontSize: 15 };
  }

  if (revenue >= 25_000_000_000) {
    return { width: 190, minHeight: 72, fontSize: 14 };
  }

  return { width: 172, minHeight: 66, fontSize: 13 };
}

export function getNodeBorderColor(node: EconomicNode) {
  const primaryCategory = node.categoryIds?.[0] ?? node.id;
  return getNodeColorByCategory(primaryCategory);
}

export function getRelationshipColorEntries() {
  return Object.entries(relationshipColors) as [RelationshipType, string][];
}

export function getCategoryColorEntries() {
  return Object.entries(categoryColors);
}
