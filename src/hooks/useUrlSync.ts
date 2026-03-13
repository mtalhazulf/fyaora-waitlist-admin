"use client";

import { useEffect, useRef } from "react";
import { useSearchParams, useRouter, usePathname } from "next/navigation";
import { useWaitlistStore } from "@/store/waitlistStore";
import type { WaitlistFilters } from "@/types/waitlist";

const PARAM_MAP = {
  search: "q",
  postcode: "postcode",
  registrationStatus: "status",
  dateStart: "from",
  dateEnd: "to",
  vendorType: "vendor",
  serviceOffering: "service",
  tab: "tab",
} as const;

const PAGE_PARAM = "page";

const ARRAY_KEYS = ["registrationStatus", "vendorType", "serviceOffering"] as const;

function parseUrlToFilters(params: URLSearchParams): {
  filters: Partial<WaitlistFilters>;
  page: number;
} {
  const filters: Partial<WaitlistFilters> = {};

  const q = params.get(PARAM_MAP.search);
  if (q) filters.search = q;

  const postcode = params.get(PARAM_MAP.postcode);
  if (postcode) filters.postcode = postcode;

  const from = params.get(PARAM_MAP.dateStart);
  if (from) filters.dateStart = from;

  const to = params.get(PARAM_MAP.dateEnd);
  if (to) filters.dateEnd = to;

  const tab = params.get(PARAM_MAP.tab);
  if (tab === "service-providers" || tab === "customers") filters.tab = tab;

  for (const key of ARRAY_KEYS) {
    const val = params.get(PARAM_MAP[key]);
    if (val) {
      filters[key] = val.split(",").filter(Boolean);
    }
  }

  const page = Math.max(1, parseInt(params.get(PAGE_PARAM) ?? "1", 10) || 1);

  return { filters, page };
}

function filtersToParams(
  filters: WaitlistFilters,
  page: number
): URLSearchParams {
  const params = new URLSearchParams();

  if (filters.search) params.set(PARAM_MAP.search, filters.search);
  if (filters.postcode) params.set(PARAM_MAP.postcode, filters.postcode);
  if (filters.dateStart) params.set(PARAM_MAP.dateStart, filters.dateStart);
  if (filters.dateEnd) params.set(PARAM_MAP.dateEnd, filters.dateEnd);
  if (filters.tab !== "service-providers") params.set(PARAM_MAP.tab, filters.tab);

  for (const key of ARRAY_KEYS) {
    const arr = filters[key];
    if (arr.length > 0) {
      params.set(PARAM_MAP[key], arr.join(","));
    }
  }

  if (page > 1) params.set(PAGE_PARAM, String(page));

  return params;
}

export function useUrlSync() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();
  const isInitialized = useRef(false);

  useEffect(() => {
    if (isInitialized.current) return;
    isInitialized.current = true;

    const hasParams = searchParams.toString().length > 0;
    if (!hasParams) {
      useWaitlistStore.getState().initFromUrl({});
      return;
    }

    const { filters, page } = parseUrlToFilters(searchParams);
    useWaitlistStore.getState().initFromUrl(filters, page);
  }, [searchParams]);

  useEffect(() => {
    const unsubscribe = useWaitlistStore.subscribe((state, prevState) => {
      if (!state._urlInitialized) return;

      const filtersChanged = state.filters !== prevState.filters;
      const pageChanged = state.pagination.page !== prevState.pagination.page;
      if (!filtersChanged && !pageChanged) return;

      const params = filtersToParams(state.filters, state.pagination.page);
      const paramString = params.toString();
      const newUrl = paramString ? `${pathname}?${paramString}` : pathname;

      router.replace(newUrl, { scroll: false });
    });

    return unsubscribe;
  }, [router, pathname]);
}
