import { create } from "zustand";
import {
  categoryIds,
  moneyFlowBuckets,
  relationshipTypes,
} from "../data/economicGraph";
import type {
  EconomicNode,
  GraphFilters,
  MoneyFlowBucket,
  RelationshipType,
} from "../types/graph";
import { getCompanyCategoryIds, getPrimaryCategoryId } from "../utils/graphTransforms";

type FocusRequest = {
  nodeId: string;
  nonce: number;
};

type GraphStore = {
  expandedCategoryIds: string[];
  filters: GraphFilters;
  selectedNodeId: string | null;
  selectedEdgeId: string | null;
  searchMessage: string | null;
  focusRequest: FocusRequest | null;
  toggleCategory: (categoryId: string) => void;
  setCategoryVisibility: (categoryId: string, visible: boolean) => void;
  setRelationshipTypeVisibility: (
    relationshipType: RelationshipType,
    visible: boolean,
  ) => void;
  setMoneyFlowBucketVisibility: (
    moneyFlowBucket: MoneyFlowBucket,
    visible: boolean,
  ) => void;
  setShowCompanyLevel: (showCompanyLevel: boolean) => void;
  selectNode: (nodeId: string | null) => void;
  selectEdge: (edgeId: string | null) => void;
  revealCompany: (company: EconomicNode) => void;
  setSearchMessage: (message: string | null) => void;
  resetGraph: () => void;
};

const defaultFilters = (): GraphFilters => ({
  visibleCategoryIds: [...categoryIds],
  relationshipTypes: [...relationshipTypes],
  moneyFlowBuckets: [...moneyFlowBuckets],
  showCompanyLevel: false,
});

const addUnique = <T,>(values: T[], additions: T[]) =>
  Array.from(new Set<T>([...values, ...additions]));

export const useGraphStore = create<GraphStore>((set) => ({
  expandedCategoryIds: [],
  filters: defaultFilters(),
  selectedNodeId: null,
  selectedEdgeId: null,
  searchMessage: null,
  focusRequest: null,
  toggleCategory: (categoryId) =>
    set((state) => {
      const isExpanded = state.expandedCategoryIds.includes(categoryId);

      return {
        expandedCategoryIds: isExpanded
          ? state.expandedCategoryIds.filter((id) => id !== categoryId)
          : [...state.expandedCategoryIds, categoryId],
        selectedNodeId: categoryId,
        selectedEdgeId: null,
        searchMessage: null,
      };
    }),
  setCategoryVisibility: (categoryId, visible) =>
    set((state) => {
      const nextVisibleCategoryIds = visible
        ? addUnique(state.filters.visibleCategoryIds, [categoryId])
        : state.filters.visibleCategoryIds.filter((id) => id !== categoryId);

      return {
        filters: {
          ...state.filters,
          visibleCategoryIds: nextVisibleCategoryIds,
        },
      };
    }),
  setRelationshipTypeVisibility: (relationshipType, visible) =>
    set((state) => {
      const nextRelationshipTypes = visible
        ? addUnique(state.filters.relationshipTypes, [relationshipType])
        : state.filters.relationshipTypes.filter((type) => type !== relationshipType);

      return {
        filters: {
          ...state.filters,
          relationshipTypes: nextRelationshipTypes,
        },
      };
    }),
  setMoneyFlowBucketVisibility: (moneyFlowBucket, visible) =>
    set((state) => {
      const nextMoneyFlowBuckets = visible
        ? addUnique(state.filters.moneyFlowBuckets, [moneyFlowBucket])
        : state.filters.moneyFlowBuckets.filter((bucket) => bucket !== moneyFlowBucket);

      return {
        filters: {
          ...state.filters,
          moneyFlowBuckets: nextMoneyFlowBuckets,
        },
      };
    }),
  setShowCompanyLevel: (showCompanyLevel) =>
    set((state) => ({
      filters: {
        ...state.filters,
        showCompanyLevel,
      },
      searchMessage: null,
    })),
  selectNode: (nodeId) =>
    set({
      selectedNodeId: nodeId,
      selectedEdgeId: null,
      searchMessage: null,
    }),
  selectEdge: (edgeId) =>
    set({
      selectedNodeId: null,
      selectedEdgeId: edgeId,
      searchMessage: null,
    }),
  revealCompany: (company) =>
    set((state) => {
      const categoryIdsForCompany = getCompanyCategoryIds(company);
      const primaryCategoryId = getPrimaryCategoryId(company);
      const nextNonce = (state.focusRequest?.nonce ?? 0) + 1;

      return {
        expandedCategoryIds: addUnique(state.expandedCategoryIds, [
          primaryCategoryId,
        ]),
        filters: {
          ...state.filters,
          visibleCategoryIds: addUnique(
            state.filters.visibleCategoryIds,
            categoryIdsForCompany,
          ),
        },
        selectedNodeId: company.id,
        selectedEdgeId: null,
        searchMessage: null,
        focusRequest: {
          nodeId: company.id,
          nonce: nextNonce,
        },
      };
    }),
  setSearchMessage: (message) => set({ searchMessage: message }),
  resetGraph: () =>
    set({
      expandedCategoryIds: [],
      filters: defaultFilters(),
      selectedNodeId: null,
      selectedEdgeId: null,
      searchMessage: null,
      focusRequest: null,
    }),
}));
