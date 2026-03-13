export interface ServiceProvider {
  id: string;
  email: string;
  phoneNumber: string;
  postcode: string;
  vendorType: "Independent" | "Company";
  serviceOffering: string;
  signupDate: string;
  status: "Onboarded" | "Rejected" | "-";
  companyName: string;
  contactEmail: string;
  country: string;
  customerType: "Customer" | "Vendor";
  inviteStatus: "invited" | "active" | "pending";
  services: string[];
  internalNotes: string;
}

export interface WaitlistFilters {
  postcode: string;
  registrationStatus: string[];
  dateStart: string;
  dateEnd: string;
  vendorType: string[];
  serviceOffering: string[];
  search: string;
  tab: "service-providers" | "customers";
}

export type SortableColumn =
  | "email"
  | "phoneNumber"
  | "postcode"
  | "vendorType"
  | "serviceOffering"
  | "signupDate"
  | "status";

export interface SortState {
  column: SortableColumn | null;
  direction: "asc" | "desc";
}

export interface PaginationState {
  page: number;
  totalPages: number;
  pageSize: number;
}
