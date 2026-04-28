import type { MoneyFlowBucket, RelationshipType } from "../types/graph";

export const moneyBucketLabels: Record<MoneyFlowBucket, string> = {
  low: "Low: <$100M",
  medium: "Medium: $100M-$1B",
  high: "High: $1B-$10B",
  very_high: "Very high: $10B+",
  unknown: "Unknown",
};

export const relationshipTypeLabels: Record<RelationshipType, string> = {
  supplies_to: "Supplies to",
  buys_from: "Buys from",
  manufactures_for: "Manufactures for",
  designs_for: "Designs for",
  cloud_provider_for: "Cloud provider for",
  compute_provider_for: "Compute provider for",
  chips_used_by: "Chips used by",
  software_used_by: "Software used by",
  capital_equipment_for: "Capital equipment for",
  demand_from: "Demand from",
  invests_in: "Invests in",
  strategic_partner: "Strategic partner",
  customer_of: "Customer of",
};

const compactCurrency = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  notation: "compact",
  maximumFractionDigits: 1,
});

export function formatUsd(value?: number | null) {
  if (value == null) {
    return "Not disclosed";
  }

  return compactCurrency.format(value);
}

export function formatUsdRange(
  min?: number | null,
  max?: number | null,
) {
  if (min == null && max == null) {
    return "No numeric estimate";
  }

  if (min != null && max != null) {
    return `${formatUsd(min)} - ${formatUsd(max)}`;
  }

  if (min != null) {
    return `${formatUsd(min)}+`;
  }

  return `Up to ${formatUsd(max)}`;
}

export function formatList(items?: string[]) {
  if (!items?.length) {
    return "Not specified";
  }

  return items.join(", ");
}
