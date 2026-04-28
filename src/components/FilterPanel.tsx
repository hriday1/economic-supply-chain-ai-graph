import type { ReactNode } from "react";
import { categoryIds, economicGraph, moneyFlowBuckets, relationshipTypes } from "../data/economicGraph";
import type { GraphFilters, MoneyFlowBucket, RelationshipType } from "../types/graph";
import { moneyBucketLabels, relationshipTypeLabels } from "../utils/format";

type FilterPanelProps = {
  filters: GraphFilters;
  onCategoryVisibilityChange: (categoryId: string, visible: boolean) => void;
  onRelationshipVisibilityChange: (
    relationshipType: RelationshipType,
    visible: boolean,
  ) => void;
  onMoneyBucketVisibilityChange: (
    moneyFlowBucket: MoneyFlowBucket,
    visible: boolean,
  ) => void;
  onCompanyLevelChange: (showCompanyLevel: boolean) => void;
};

const categoryLabelById = new Map(
  economicGraph.nodes
    .filter((node) => node.type !== "company")
    .map((node) => [node.id, node.label]),
);

export function FilterPanel({
  filters,
  onCategoryVisibilityChange,
  onRelationshipVisibilityChange,
  onMoneyBucketVisibilityChange,
  onCompanyLevelChange,
}: FilterPanelProps) {
  return (
    <section className="space-y-5">
      <div className="rounded-2xl border border-teal-300/20 bg-teal-300/10 p-3">
        <label className="flex cursor-pointer items-start gap-3">
          <input
            type="checkbox"
            checked={filters.showCompanyLevel}
            onChange={(event) => onCompanyLevelChange(event.target.checked)}
            className="mt-1 h-4 w-4 accent-teal-300"
          />
          <span>
            <span className="block text-sm font-bold text-teal-100">
              Company-level view
            </span>
            <span className="block text-xs leading-relaxed text-slate-400">
              Show all seeded company nodes instead of only expanded categories.
            </span>
          </span>
        </label>
      </div>

      <FilterGroup title="Sectors">
        {categoryIds.map((categoryId) => (
          <CheckboxRow
            key={categoryId}
            label={categoryLabelById.get(categoryId) ?? categoryId}
            checked={filters.visibleCategoryIds.includes(categoryId)}
            onChange={(checked) => onCategoryVisibilityChange(categoryId, checked)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Money Flow">
        {moneyFlowBuckets.map((bucket) => (
          <CheckboxRow
            key={bucket}
            label={moneyBucketLabels[bucket]}
            checked={filters.moneyFlowBuckets.includes(bucket)}
            onChange={(checked) => onMoneyBucketVisibilityChange(bucket, checked)}
          />
        ))}
      </FilterGroup>

      <FilterGroup title="Relationships">
        {relationshipTypes.map((relationshipType) => (
          <CheckboxRow
            key={relationshipType}
            label={relationshipTypeLabels[relationshipType]}
            checked={filters.relationshipTypes.includes(relationshipType)}
            onChange={(checked) =>
              onRelationshipVisibilityChange(relationshipType, checked)
            }
          />
        ))}
      </FilterGroup>
    </section>
  );
}

function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div>
      <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-teal-200/70">
        {title}
      </h3>
      <div className="max-h-52 space-y-1 overflow-y-auto pr-1">{children}</div>
    </div>
  );
}

function CheckboxRow({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-3 rounded-xl px-2 py-1.5 text-sm text-slate-300 transition hover:bg-white/[0.05]">
      <input
        type="checkbox"
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="h-4 w-4 accent-teal-300"
      />
      <span className="leading-snug">{label}</span>
    </label>
  );
}
