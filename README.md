# Economic Supply Chain Graph

An MVP web app for exploring a money-weighted supply-chain-demand map across semiconductors, tech platforms, AI infrastructure, hardware, robotics, cloud, software, and major demand sources.

The app starts at a category-level map. Clicking a category expands related company nodes, clicking a company opens its supply-chain profile, and clicking an edge shows the estimated money-flow relationship behind it.

## Run Locally

```bash
npm install
npm run dev
```

Useful scripts:

```bash
npm run typecheck
npm run build
npm run preview
```

## What Is Included

- React, TypeScript, Vite, Tailwind CSS, Zustand, and React Flow via `@xyflow/react`.
- Local TypeScript seed data in `src/data/economicGraph.ts`.
- At least 12 category/subcategory/demand nodes, 35 company nodes, and 50 money-weighted relationship edges.
- Expand/collapse category behavior.
- Search across the full MVP company dataset, including companies that are currently hidden.
- Sector, relationship-type, and money-flow filters.
- Right-side detail panels for selected nodes and edges.
- Reusable visual mapping utilities for node color, node size, edge color, and edge width.

## Current Limitations

This is intentionally an MVP. Revenue values and edge weights are approximate, bucketed, and manually seeded. The app does not yet cite sources, fetch live financial data, or automatically infer missing companies. The data is structured for extensibility, but it is not financial advice or a source of truth.

## Add A Company Manually

1. Open `src/data/economicGraph.ts`.
2. Add an `EconomicNode` with `type: "company"`, a stable `id`, a primary `category`, and one or more `categoryIds`.
3. Add supplier/customer details to the node fields.
4. Add one or more `EconomicEdge` records connecting the company to suppliers, customers, categories, or demand sources.
5. Include `moneyFlowBucket`, `confidence`, and `explanation` on every edge.

For example, a new company can be made visible under the AI category by adding `categoryIds: ["ai-labs-infrastructure"]`. Search will automatically find it as long as the node exists in the dataset.

## Future AI-Powered Company Ingestion

The current local dataset can later be replaced or supplemented by an ingestion pipeline:

1. User types a company name.
2. Backend searches public web sources and company filings.
3. LLM extracts sector, products, suppliers, customers, dependencies, and demand drivers.
4. Estimation service assigns money-flow buckets using revenue, segment reports, customer disclosures, import/export data, and market reports.
5. Generated nodes and edges are stored with citations, confidence scores, and human-editable evidence.

The clean seam for this is the `EconomicGraphDataset` shape in `src/types/graph.ts`. A future backend can return the same shape from PostgreSQL, Neo4j, Supabase, or a graph API.

## Recommended Next Features

- Automatic company ingestion by name.
- Web search and source citation.
- LLM-based supply-chain extraction.
- Money-flow estimation using revenue, segment reports, supplier/customer disclosures, import/export data, and market reports.
- Database backend using Neo4j or PostgreSQL.
- Timeline mode to show how relationships change over years.
- Scenario analysis such as "What happens if TSMC capacity is constrained?"
- Scenario analysis such as "What companies benefit if AI inference demand doubles?"
- Scenario analysis such as "What robotics companies depend most on NVIDIA GPUs?"
- Export graph as image or JSON.
- Confidence scoring and source-backed evidence panel.
