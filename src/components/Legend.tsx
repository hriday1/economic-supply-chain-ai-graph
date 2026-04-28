import { moneyFlowBuckets, relationshipTypes } from "../data/economicGraph";
import { moneyBucketLabels, relationshipTypeLabels } from "../utils/format";
import {
  getEdgeColorByRelationshipType,
  getEdgeWidthByMoneyFlow,
} from "../utils/visualMappings";

export function Legend() {
  return (
    <section className="space-y-4">
      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-teal-200/70">
          Money weight
        </h3>
        <div className="space-y-2">
          {moneyFlowBuckets.map((bucket) => (
            <div key={bucket} className="flex items-center gap-3 text-xs text-slate-300">
              <span
                className="inline-block w-12 rounded-full bg-teal-300"
                style={{ height: getEdgeWidthByMoneyFlow(bucket) }}
              />
              <span>{moneyBucketLabels[bucket]}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.22em] text-teal-200/70">
          Edge colors
        </h3>
        <div className="max-h-44 space-y-2 overflow-y-auto pr-1">
          {relationshipTypes.map((relationshipType) => (
            <div
              key={relationshipType}
              className="flex items-center gap-3 text-xs text-slate-300"
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{
                  backgroundColor: getEdgeColorByRelationshipType(relationshipType),
                }}
              />
              <span>{relationshipTypeLabels[relationshipType]}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
