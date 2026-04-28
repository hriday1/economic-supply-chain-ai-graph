import type { EconomicNode } from "../types/graph";

const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

export function findCompanyByName(nodes: EconomicNode[], query: string) {
  const normalizedQuery = normalize(query);

  if (!normalizedQuery) {
    return null;
  }

  const companies = nodes.filter((node) => node.type === "company");

  return (
    companies.find((company) => {
      const candidates = [company.label, company.id, ...(company.aliases ?? [])];
      return candidates.some((candidate) => normalize(candidate) === normalizedQuery);
    }) ??
    companies.find((company) => {
      const candidates = [company.label, company.id, ...(company.aliases ?? [])];
      return candidates.some((candidate) =>
        normalize(candidate).includes(normalizedQuery),
      );
    }) ??
    null
  );
}
