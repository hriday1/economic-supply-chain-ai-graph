export type MoneyFlowBucket =
  | "low"
  | "medium"
  | "high"
  | "very_high"
  | "unknown";

export type ConfidenceLevel = "low" | "medium" | "high";

export type NodeType =
  | "category"
  | "subcategory"
  | "company"
  | "demand_source";

export type RelationshipType =
  | "supplies_to"
  | "buys_from"
  | "manufactures_for"
  | "designs_for"
  | "cloud_provider_for"
  | "compute_provider_for"
  | "chips_used_by"
  | "software_used_by"
  | "capital_equipment_for"
  | "demand_from"
  | "invests_in"
  | "strategic_partner"
  | "customer_of";

export type EconomicNode = {
  id: string;
  label: string;
  type: NodeType;
  category?: string;
  categoryIds?: string[];
  description?: string;
  businessModel?: string;
  marketRole?: string[];
  revenueEstimateUsd?: number | null;
  demandDrivers?: string[];
  keyDependencies?: string[];
  suppliers?: string[];
  customers?: string[];
  aliases?: string[];
  notes?: string;
};

export type EconomicEdge = {
  id: string;
  source: string;
  target: string;
  relationshipType: RelationshipType;
  moneyFlowBucket: MoneyFlowBucket;
  estimatedAnnualFlowUsdMin?: number | null;
  estimatedAnnualFlowUsdMax?: number | null;
  confidence: ConfidenceLevel;
  label: string;
  explanation: string;
};

export type EconomicGraphDataset = {
  nodes: EconomicNode[];
  edges: EconomicEdge[];
};

export type GraphFilters = {
  visibleCategoryIds: string[];
  relationshipTypes: RelationshipType[];
  moneyFlowBuckets: MoneyFlowBucket[];
  showCompanyLevel: boolean;
};

export type VisibleEconomicGraph = {
  nodes: EconomicNode[];
  edges: EconomicEdge[];
};
