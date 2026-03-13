"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { useQuery, useQueryClient, useMutation } from "@tanstack/react-query";
import { useWaitlistStore } from "@/store/waitlistStore";
import { fetchWaitlist, updateProviderStatus, updateProviderNotes } from "@/lib/api";
import type { SortableColumn } from "@/types/waitlist";
import {
  Pencil,
  Search,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  ChevronsUpDown,
  SlidersHorizontal,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import Checkbox from "./Checkbox";
import UserDetailsModal from "./UserDetailsModal";

const TABLE_HEADERS: { label: string; key: SortableColumn }[] = [
  { label: "Email", key: "email" },
  { label: "Phone Number", key: "phoneNumber" },
  { label: "Postcode", key: "postcode" },
  { label: "Vendor Type", key: "vendorType" },
  { label: "Service Offering", key: "serviceOffering" },
  { label: "Signup Date", key: "signupDate" },
  { label: "Status", key: "status" },
];

function useDebounce<T>(value: T, delay: number): T {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debounced;
}

function StatusBadge({ status }: { status: string }) {
  const cls =
    status === "Onboarded"
      ? "text-green-700 bg-green-50"
      : status === "Rejected"
      ? "text-red-700 bg-red-50"
      : "text-[#2b3641] bg-gray-50";
  return (
    <span
      className={`text-xs sm:text-sm font-medium font-[family-name:var(--font-poppins)] px-2 py-0.5 rounded inline-block ${cls}`}
    >
      {status}
    </span>
  );
}

export default function WaitlistTable() {
  const {
    filters,
    pagination,
    sort,
    selectedRows,
    selectedProvider,
    setPage,
    setSearch,
    setSort,
    setFilter,
    toggleRow,
    toggleAllRows,
    setSidebarOpen,
    setSelectedProvider,
  } = useWaitlistStore();

  const queryClient = useQueryClient();

  const statusMutation = useMutation({
    mutationFn: ({ id, status }: { id: string; status: "Onboarded" | "Rejected" }) =>
      updateProviderStatus(id, status),
    onSuccess: (updated) => {
      queryClient.invalidateQueries({ queryKey: ["waitlist"] });
      setSelectedProvider(updated);
      toast.success(`Provider ${updated.status === "Onboarded" ? "onboarded" : "rejected"} successfully`);
    },
    onError: () => {
      toast.error("Failed to update status");
    },
  });

  const notesMutation = useMutation({
    mutationFn: ({ id, notes }: { id: string; notes: string }) =>
      updateProviderNotes(id, notes),
    onSuccess: (updated) => {
      setSelectedProvider(updated);
      toast.success("Notes saved successfully");
    },
    onError: () => {
      toast.error("Failed to save notes");
    },
  });

  const searchInputRef = useRef<HTMLInputElement>(null);
  const [localSearch, setLocalSearch] = useState(filters.search);
  const debouncedSearch = useDebounce(localSearch, 300);

  useEffect(() => {
    setLocalSearch(filters.search);
  }, [filters.search]);

  useEffect(() => {
    if (debouncedSearch !== filters.search) {
      setSearch(debouncedSearch);
    }
  }, [debouncedSearch, setSearch, filters.search]);

  const handleSearchChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      setLocalSearch(e.target.value);
    },
    []
  );

  const clearSearch = useCallback(() => {
    setLocalSearch("");
    setSearch("");
    searchInputRef.current?.focus();
  }, [setSearch]);

  const queryKey = [
    "waitlist",
    {
      tab: filters.tab,
      search: filters.search,
      postcode: filters.postcode,
      registrationStatus: filters.registrationStatus,
      vendorType: filters.vendorType,
      serviceOffering: filters.serviceOffering,
      dateStart: filters.dateStart,
      dateEnd: filters.dateEnd,
    },
    { page: pagination.page, pageSize: pagination.pageSize },
    { sortColumn: sort.column, sortDirection: sort.direction },
  ] as const;

  const { data, isLoading, isError, isFetching } = useQuery({
    queryKey,
    queryFn: () => fetchWaitlist(filters, pagination.page, pagination.pageSize, sort),
    placeholderData: (prev) => prev,
    retry: 2,
  });

  const providers = data?.data ?? [];
  const totalPages = data?.totalPages ?? pagination.totalPages;
  const total = data?.total ?? 0;

  const allSelected =
    providers.length > 0 && selectedRows.length === providers.length;

  const activeFilterCount =
    (filters.postcode ? 1 : 0) +
    filters.registrationStatus.length +
    (filters.dateStart ? 1 : 0) +
    (filters.dateEnd ? 1 : 0) +
    filters.vendorType.length +
    filters.serviceOffering.length;

  return (
    <div className="flex-1 flex flex-col min-w-0 min-h-0">
      <div className="flex items-center justify-between shrink-0">
        <h1 className="text-[#2b3641] text-2xl sm:text-[32px] font-bold font-[family-name:var(--font-poppins)] leading-tight sm:leading-[44px]">
          Waitlist
        </h1>
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden flex items-center gap-1.5 text-[#1a78f2] text-sm font-medium font-[family-name:var(--font-poppins)] px-3 py-1.5 border border-[#1a78f2] rounded-lg hover:bg-[#eef4ff] transition-colors relative"
        >
          <SlidersHorizontal size={16} />
          <span>Filters</span>
          {activeFilterCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-[#1a78f2] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
              {activeFilterCount}
            </span>
          )}
        </button>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between mt-3 sm:mt-4 gap-3 shrink-0">
        <div className="flex items-center gap-2 sm:gap-4">
          <button
            onClick={() => setFilter("tab", "service-providers")}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium font-[family-name:var(--font-poppins)] tracking-wide transition-colors whitespace-nowrap cursor-pointer ${
              filters.tab === "service-providers"
                ? "bg-[#c8d5d9] text-[#4e4636]"
                : "border border-[#807664] text-[#4e4636] hover:bg-[#f0f0f0]"
            }`}
          >
            Service Providers
          </button>
          <button
            onClick={() => setFilter("tab", "customers")}
            className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium font-[family-name:var(--font-poppins)] tracking-wide transition-colors whitespace-nowrap cursor-pointer ${
              filters.tab === "customers"
                ? "bg-[#c8d5d9] text-[#4e4636]"
                : "border border-[#807664] text-[#4e4636] hover:bg-[#f0f0f0]"
            }`}
          >
            Customers
          </button>
        </div>

        <div className="flex items-center border border-[#d3d8dd] rounded-sm bg-white w-full sm:w-[264px] hover:border-[#1a78f2] transition-colors focus-within:border-[#1a78f2]">
          <input
            ref={searchInputRef}
            type="text"
            placeholder="Search by email, phone, postcode..."
            value={localSearch}
            onChange={handleSearchChange}
            maxLength={100}
            className="flex-1 px-3 py-1.5 sm:py-1 text-sm font-[family-name:var(--font-poppins)] text-[#2b3641] placeholder:text-[#88939d] outline-none bg-transparent min-w-0"
          />
          {localSearch && (
            <button
              onClick={clearSearch}
              className="text-[#88939d] hover:text-[#2b3641] transition-colors p-1 cursor-pointer"
              title="Clear search"
            >
              <X size={14} />
            </button>
          )}
          <div className="border-l border-[#e7e8ea] p-2.5">
            {isFetching && localSearch ? (
              <Loader2 size={14} className="text-[#1a78f2] animate-spin" />
            ) : (
              <Search size={14} className="text-[#88939d]" />
            )}
          </div>
        </div>
      </div>

      <div className="mt-4 flex-1 overflow-auto min-h-0">
        <table className="w-full border-collapse table-fixed min-w-[1050px]">
          <colgroup>
            <col className="w-[44px]" />
            <col className="w-[18%]" />
            <col className="w-[14%]" />
            <col className="w-[9%]" />
            <col className="w-[11%]" />
            <col className="w-[13%]" />
            <col className="w-[11%]" />
            <col className="w-[10%]" />
            <col className="w-[64px]" />
          </colgroup>
          <thead className="sticky top-0 z-10">
            <tr className="bg-[#f4f7f9]">
              <th className="border-b border-[#bcc2c8] p-3">
                <Checkbox
                  checked={allSelected}
                  onChange={() =>
                    toggleAllRows(providers.map((p) => p.id))
                  }
                />
              </th>
              {TABLE_HEADERS.map(({ label, key }) => (
                <th
                  key={key}
                  onClick={() => setSort(key)}
                  className="border-b border-[#bcc2c8] p-3 text-left text-[15px] font-bold text-[#2b3641] font-[family-name:var(--font-poppins)] tracking-wide cursor-pointer select-none hover:bg-[#edf0f3] transition-colors"
                >
                  <div className="flex items-center gap-1">
                    {label}
                    {sort.column === key ? (
                      sort.direction === "asc" ? (
                        <ChevronUp size={14} className="text-[#1a78f2]" />
                      ) : (
                        <ChevronDown size={14} className="text-[#1a78f2]" />
                      )
                    ) : (
                      <ChevronsUpDown size={14} className="text-[#bcc2c8]" />
                    )}
                  </div>
                </th>
              ))}
              <th className="border-b border-[#bcc2c8] p-3 text-left text-[15px] font-bold text-[#2b3641] font-[family-name:var(--font-poppins)] tracking-wide">
                Actions
              </th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td
                  colSpan={9}
                  className="text-center py-10 text-[#88939d] font-[family-name:var(--font-poppins)]"
                >
                  <Loader2 size={24} className="inline animate-spin mr-2 align-middle" />
                  Loading...
                </td>
              </tr>
            ) : isError ? (
              <tr>
                <td
                  colSpan={9}
                  className="text-center py-10 text-red-500 font-[family-name:var(--font-poppins)]"
                >
                  Failed to load data. Please try again.
                </td>
              </tr>
            ) : providers.length === 0 ? (
              <tr>
                <td
                  colSpan={9}
                  className="text-center py-10 text-[#88939d] font-[family-name:var(--font-poppins)]"
                >
                  {filters.search
                    ? `No results found for "${filters.search}"`
                    : "No results found"}
                </td>
              </tr>
            ) : (
              providers.map((provider) => (
                <tr
                  key={provider.id}
                  className={`border-b border-[#f0f0f0] transition-colors ${
                    selectedRows.includes(provider.id)
                      ? "bg-[#eef4ff]"
                      : "bg-white hover:bg-[#fafbfc]"
                  }`}
                >
                  <td className="p-3">
                    <Checkbox
                      checked={selectedRows.includes(provider.id)}
                      onChange={() => toggleRow(provider.id)}
                    />
                  </td>
                  <td className="p-3 text-sm text-[#2b3641] font-[family-name:var(--font-poppins)] tracking-wide truncate">
                    {provider.email}
                  </td>
                  <td className="p-3 text-sm text-[#2b3641] font-[family-name:var(--font-poppins)] tracking-wide whitespace-nowrap">
                    {provider.phoneNumber}
                  </td>
                  <td className="p-3 text-sm text-[#2b3641] font-[family-name:var(--font-poppins)] tracking-wide">
                    {provider.postcode}
                  </td>
                  <td className="p-3 text-sm text-[#2b3641] font-[family-name:var(--font-poppins)] tracking-wide">
                    {provider.vendorType}
                  </td>
                  <td className="p-3 text-sm text-[#2b3641] font-[family-name:var(--font-poppins)] tracking-wide">
                    {provider.serviceOffering}
                  </td>
                  <td className="p-3 text-sm text-[#2b3641] font-[family-name:var(--font-poppins)] tracking-wide whitespace-nowrap">
                    {provider.signupDate}
                  </td>
                  <td className="p-3">
                    <StatusBadge status={provider.status} />
                  </td>
                  <td className="p-3">
                    <button
                      onClick={() => setSelectedProvider(provider)}
                      className="text-[#88939d] hover:text-[#1a78f2] transition-colors p-1 rounded hover:bg-[#eef4ff] cursor-pointer"
                      title="Edit"
                    >
                      <Pencil size={18} />
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <div className="flex items-center mt-3 shrink-0 pt-2">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setPage(Math.max(1, pagination.page - 1))}
            disabled={pagination.page === 1}
            className="border border-[#cfd1d4] rounded p-2 sm:p-2.5 bg-white disabled:opacity-40 hover:bg-[#f4f7f9] hover:border-[#1a78f2] transition-colors disabled:hover:bg-white disabled:hover:border-[#cfd1d4] cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronLeft size={12} />
          </button>
          {Array.from({ length: totalPages }, (_, i) => i + 1).map(
            (page) => (
              <button
                key={page}
                onClick={() => setPage(page)}
                className={`border rounded min-w-[28px] sm:min-w-[32px] h-[28px] sm:h-[32px] text-xs sm:text-sm font-medium font-[family-name:var(--font-poppins)] transition-colors cursor-pointer ${
                  page === pagination.page
                    ? "border-[#4680ff] text-[#4680ff] bg-white"
                    : "border-[#efefef] text-[#1e1e1e] bg-white hover:border-[#4680ff] hover:text-[#4680ff]"
                }`}
              >
                {page}
              </button>
            )
          )}
          <button
            onClick={() =>
              setPage(Math.min(totalPages, pagination.page + 1))
            }
            disabled={pagination.page === totalPages}
            className="border border-[#cfd1d4] rounded p-2 sm:p-2.5 bg-white disabled:opacity-40 hover:bg-[#f4f7f9] hover:border-[#1a78f2] transition-colors disabled:hover:bg-white disabled:hover:border-[#cfd1d4] cursor-pointer disabled:cursor-not-allowed"
          >
            <ChevronRight size={12} />
          </button>
        </div>
      </div>
      <UserDetailsModal
        provider={selectedProvider}
        onClose={() => setSelectedProvider(null)}
        onStatusChange={(id, status) => statusMutation.mutate({ id, status })}
        onNotesChange={(id, notes) => notesMutation.mutate({ id, notes })}
      />
    </div>
  );
}
