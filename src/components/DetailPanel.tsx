import type { EconomicEdge, EconomicNode } from "../types/graph";
import {
  formatList,
  formatUsd,
  formatUsdRange,
  moneyBucketLabels,
  relationshipTypeLabels,
} from "../utils/format";
import { getNodeBorderColor } from "../utils/visualMappings";

type DetailPanelProps = {
  node: EconomicNode | null;
  edge: EconomicEdge | null;
  getNodeLabel: (nodeId: string) => string;
};

export function DetailPanel({ node, edge, getNodeLabel }: DetailPanelProps) {
  return (
    <aside className="flex h-full min-h-0 w-full flex-col overflow-y-auto border-l border-white/10 bg-panel/88 p-5 backdrop-blur-xl lg:w-[390px]">
      {!node && !edge ? <EmptyState /> : null}
      {node ? <NodeDetails node={node} /> : null}
      {edge ? <EdgeDetails edge={edge} getNodeLabel={getNodeLabel} /> : null}
    </aside>
  );
}

function EmptyState() {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
      <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-200/70">
        Inspect
      </p>
      <h2 className="mt-3 font-display text-2xl font-bold text-slate-50">
        Pick a node or edge
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-slate-400">
        Click a category to expand it. Click a company for suppliers, customers,
        dependencies, and demand drivers. Click an edge for relationship logic
        and money-flow confidence.
      </p>
    </div>
  );
}

function NodeDetails({ node }: { node: EconomicNode }) {
  const isCompany = node.type === "company";

  return (
    <article className="space-y-5">
      <div
        className="rounded-3xl border bg-white/[0.04] p-5"
        style={{ borderColor: `${getNodeBorderColor(node)}66` }}
      >
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-200/70">
          {node.type.replace("_", " ")}
        </p>
        <h2 className="mt-3 font-display text-3xl font-bold text-slate-50">
          {node.label}
        </h2>
        {node.category ? (
          <p className="mt-2 text-sm font-semibold text-teal-100">{node.category}</p>
        ) : null}
        <p className="mt-4 text-sm leading-relaxed text-slate-300">
          {node.description ?? "No description available."}
        </p>
      </div>

      {isCompany ? (
        <>
          <InfoBlock title="Business model" value={node.businessModel} />
          <InfoBlock title="Market role" value={formatList(node.marketRole)} />
          <InfoBlock
            title="Revenue estimate"
            value={formatUsd(node.revenueEstimateUsd)}
          />
          <InfoBlock title="Main suppliers" value={formatList(node.suppliers)} />
          <InfoBlock title="Main customers" value={formatList(node.customers)} />
          <InfoBlock
            title="Main demand drivers"
            value={formatList(node.demandDrivers)}
          />
          <InfoBlock
            title="Key dependencies"
            value={formatList(node.keyDependencies)}
          />
          <InfoBlock title="Supply-chain notes" value={node.notes} />
        </>
      ) : (
        <InfoBlock title="Notes" value={node.notes ?? "Click this node to expand or collapse related companies."} />
      )}
    </article>
  );
}

function EdgeDetails({
  edge,
  getNodeLabel,
}: {
  edge: EconomicEdge;
  getNodeLabel: (nodeId: string) => string;
}) {
  return (
    <article className="space-y-5">
      <div className="rounded-3xl border border-white/10 bg-white/[0.04] p-5">
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-teal-200/70">
          Economic relationship
        </p>
        <h2 className="mt-3 font-display text-2xl font-bold text-slate-50">
          {getNodeLabel(edge.source)} to {getNodeLabel(edge.target)}
        </h2>
        <p className="mt-3 text-sm font-semibold text-teal-100">{edge.label}</p>
      </div>

      <InfoBlock
        title="Relationship type"
        value={relationshipTypeLabels[edge.relationshipType]}
      />
      <InfoBlock
        title="Money-flow bucket"
        value={moneyBucketLabels[edge.moneyFlowBucket]}
      />
      <InfoBlock
        title="Optional numeric estimate"
        value={formatUsdRange(
          edge.estimatedAnnualFlowUsdMin,
          edge.estimatedAnnualFlowUsdMax,
        )}
      />
      <InfoBlock title="Confidence" value={edge.confidence} />
      <InfoBlock title="Explanation" value={edge.explanation} />
    </article>
  );
}

function InfoBlock({
  title,
  value,
}: {
  title: string;
  value?: string | null;
}) {
  return (
    <section className="rounded-2xl border border-white/10 bg-white/[0.035] p-4">
      <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-300">
        {value || "Not specified"}
      </p>
    </section>
  );
}
