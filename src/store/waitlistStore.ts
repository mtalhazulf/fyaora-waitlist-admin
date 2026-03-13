import { create } from "zustand";
import type { WaitlistFilters, PaginationState, ServiceProvider, SortState, SortableColumn } from "@/types/waitlist";

interface WaitlistState {
  filters: WaitlistFilters;
  pagination: PaginationState;
  sort: SortState;
  selectedRows: string[];
  sidebarOpen: boolean;
  _urlInitialized: boolean;
  selectedProvider: ServiceProvider | null;
  setFilter: <K extends keyof WaitlistFilters>(
    key: K,
    value: WaitlistFilters[K]
  ) => void;
  toggleFilterArray: (
    key: "registrationStatus" | "vendorType" | "serviceOffering",
    value: string
  ) => void;
  setPage: (page: number) => void;
  setSearch: (search: string) => void;
  setSort: (column: SortableColumn) => void;
  toggleRow: (id: string) => void;
  toggleAllRows: (ids: string[]) => void;
  resetFilters: () => void;
  setSidebarOpen: (open: boolean) => void;
  initFromUrl: (filters: Partial<WaitlistFilters>, page?: number) => void;
  setSelectedProvider: (provider: ServiceProvider | null) => void;
}

const initialFilters: WaitlistFilters = {
  postcode: "",
  registrationStatus: [],
  dateStart: "",
  dateEnd: "",
  vendorType: [],
  serviceOffering: [],
  search: "",
  tab: "service-providers",
};

export const useWaitlistStore = create<WaitlistState>((set) => ({
  filters: initialFilters,
  pagination: { page: 1, totalPages: 5, pageSize: 10 },
  sort: { column: null, direction: "asc" },
  selectedRows: [],
  sidebarOpen: false,
  _urlInitialized: false,
  selectedProvider: null,

  setFilter: (key, value) =>
    set((state) => ({
      filters: { ...state.filters, [key]: value },
      pagination: { ...state.pagination, page: 1 },
    })),

  toggleFilterArray: (key, value) =>
    set((state) => {
      const current = state.filters[key] as string[];
      const updated = current.includes(value)
        ? current.filter((v) => v !== value)
        : [...current, value];
      return {
        filters: { ...state.filters, [key]: updated },
        pagination: { ...state.pagination, page: 1 },
      };
    }),

  setPage: (page) =>
    set((state) => ({
      pagination: { ...state.pagination, page },
    })),

  setSearch: (search) =>
    set((state) => ({
      filters: { ...state.filters, search },
      pagination: { ...state.pagination, page: 1 },
    })),

  setSort: (column) =>
    set((state) => ({
      sort: {
        column,
        direction:
          state.sort.column === column && state.sort.direction === "asc"
            ? "desc"
            : "asc",
      },
      pagination: { ...state.pagination, page: 1 },
    })),

  toggleRow: (id) =>
    set((state) => ({
      selectedRows: state.selectedRows.includes(id)
        ? state.selectedRows.filter((r) => r !== id)
        : [...state.selectedRows, id],
    })),

  toggleAllRows: (ids) =>
    set((state) => ({
      selectedRows:
        state.selectedRows.length === ids.length ? [] : [...ids],
    })),

  resetFilters: () =>
    set({
      filters: initialFilters,
      pagination: { page: 1, totalPages: 5, pageSize: 10 },
      selectedRows: [],
    }),

  setSidebarOpen: (open) => set({ sidebarOpen: open }),

  initFromUrl: (urlFilters, page) =>
    set((state) => ({
      filters: { ...state.filters, ...urlFilters },
      pagination: { ...state.pagination, page: page ?? 1 },
      _urlInitialized: true,
    })),

  setSelectedProvider: (provider) => set({ selectedProvider: provider }),
}));
