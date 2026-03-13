import type { ServiceProvider, WaitlistFilters, SortState } from "@/types/waitlist";
import { mockServiceProviders, filterProviders, sortProviders } from "./mockData";

export interface WaitlistResponse {
  data: ServiceProvider[];
  total: number;
  page: number;
  totalPages: number;
}

export async function fetchWaitlist(
  filters: WaitlistFilters,
  page: number,
  pageSize: number,
  sort?: SortState
): Promise<WaitlistResponse> {
  await new Promise((resolve) => setTimeout(resolve, 200));

  const filtered = filterProviders(mockServiceProviders, {
    postcode: filters.postcode,
    registrationStatus: filters.registrationStatus,
    vendorType: filters.vendorType,
    serviceOffering: filters.serviceOffering,
    search: filters.search,
    dateStart: filters.dateStart,
    dateEnd: filters.dateEnd,
  });

  const sorted = sort ? sortProviders(filtered, sort) : filtered;

  const start = (page - 1) * pageSize;
  const paged = sorted.slice(start, start + pageSize);
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));

  return {
    data: paged,
    total: sorted.length,
    page,
    totalPages,
  };
}

export async function updateProviderStatus(
  id: string,
  status: "Onboarded" | "Rejected"
): Promise<ServiceProvider> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  const provider = mockServiceProviders.find((p) => p.id === id);
  if (!provider) throw new Error("Provider not found");
  provider.status = status;
  return { ...provider };
}

export async function updateProviderNotes(
  id: string,
  notes: string
): Promise<ServiceProvider> {
  await new Promise((resolve) => setTimeout(resolve, 200));
  const provider = mockServiceProviders.find((p) => p.id === id);
  if (!provider) throw new Error("Provider not found");
  provider.internalNotes = notes;
  return { ...provider };
}
