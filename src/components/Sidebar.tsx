import { FilterPanel } from "./FilterPanel";
import { Legend } from "./Legend";
import { SearchBar } from "./SearchBar";
import type { GraphFilters, MoneyFlowBucket, RelationshipType } from "../types/graph";

type SidebarProps = {
  filters: GraphFilters;
  searchMessage: string | null;
  visibleCounts: {
    nodes: number;
    edges: number;
    companies: number;
  };
  datasetCounts: {
    categories: number;
    companies: number;
    edges: number;
  };
  onSearch: (query: string) => void;
  onReset: () => void;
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

export function Sidebar({
  filters,
  searchMessage,
  visibleCounts,
  datasetCounts,
  onSearch,
  onReset,
  onCategoryVisibilityChange,
  onRelationshipVisibilityChange,
  onMoneyBucketVisibilityChange,
  onCompanyLevelChange,
}: SidebarProps) {
  return (
    <aside className="flex h-full min-h-0 w-full flex-col gap-6 overflow-y-auto border-r border-white/10 bg-panel/88 p-5 shadow-glow backdrop-blur-xl lg:w-[360px]">
      <header className="space-y-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-teal-200/70">
            MVP dashboard
          </p>
          <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50">
            Economic Supply Chain Graph
          </h1>
        </div>
        <p className="text-sm leading-relaxed text-slate-400">
          Follow how chips, compute, platforms, hardware, robotics, and demand
          pull money through the modern economy. Approximate, editable, and
          intentionally not pretending to be an oracle in a blazer.
        </p>
        <div className="grid grid-cols-3 gap-2 text-center">
          <Metric label="Visible nodes" value={visibleCounts.nodes} />
          <Metric label="Visible edges" value={visibleCounts.edges} />
          <Metric label="Companies" value={`${visibleCounts.companies}/${datasetCounts.companies}`} />
        </div>
      </header>

      <SearchBar onSearch={onSearch} message={searchMessage} />

      <button
        type="button"
        onClick={onReset}
        className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 text-sm font-bold text-slate-100 transition hover:border-teal-300/60 hover:bg-teal-300/10"
      >
        Reset graph
      </button>

      <FilterPanel
        filters={filters}
        onCategoryVisibilityChange={onCategoryVisibilityChange}
        onRelationshipVisibilityChange={onRelationshipVisibilityChange}
        onMoneyBucketVisibilityChange={onMoneyBucketVisibilityChange}
        onCompanyLevelChange={onCompanyLevelChange}
      />

      <Legend />
    </aside>
  );
}

function Metric({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/[0.04] px-2 py-3">
      <div className="font-display text-xl font-bold text-teal-100">{value}</div>
      <div className="mt-1 text-[10px] uppercase tracking-[0.18em] text-slate-500">
        {label}
      </div>
    </div>
  );
}
