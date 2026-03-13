"use client";

import { useState, useEffect, useRef } from "react";
import { useWaitlistStore } from "@/store/waitlistStore";
import { Calendar, X } from "lucide-react";
import { toast } from "sonner";
import Checkbox from "./Checkbox";

const POSTCODE_REGEX = /^[A-Z]{1,2}\d[A-Z\d]?\s?\d[A-Z]{2}$/i;

function formatDateForDisplay(isoDate: string): string {
  if (!isoDate) return "";
  const [y, m, d] = isoDate.split("-");
  return `${d}/${m}/${y}`;
}

function DateInput({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);

  const openPicker = () => {
    inputRef.current?.showPicker?.();
    inputRef.current?.focus();
  };

  return (
    <div className="relative flex-1 min-w-0">
      <span className="absolute -top-2 left-2 bg-[#f4f7f9] px-1 text-[#1a78f2] text-[10px] font-[family-name:var(--font-poppins)] z-10">
        Date
      </span>
      <div className="border-2 border-[#1a78f2] rounded px-2 py-2 flex items-center justify-between cursor-pointer">
        <input
          ref={inputRef}
          type="date"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="bg-transparent outline-none text-[#1c1b1b] text-xs font-[family-name:var(--font-poppins)] w-full min-w-0 cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:w-0"
        />
        <button
          type="button"
          onClick={openPicker}
          className="text-[#49454f] shrink-0 hover:text-[#1a78f2] transition-colors p-0.5 rounded hover:bg-[#e8edf2]"
        >
          <Calendar size={16} />
        </button>
      </div>
      <span className="text-[10px] font-[family-name:var(--font-poppins)] px-2 mt-0.5 block text-[#4e4636]">
        {value ? formatDateForDisplay(value) : label}
      </span>
    </div>
  );
}

export default function Sidebar() {
  const { filters, setFilter, toggleFilterArray, resetFilters, sidebarOpen, setSidebarOpen } =
    useWaitlistStore();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const activeFilterCount =
    (filters.postcode ? 1 : 0) +
    filters.registrationStatus.length +
    (filters.dateStart ? 1 : 0) +
    (filters.dateEnd ? 1 : 0) +
    filters.vendorType.length +
    filters.serviceOffering.length;

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSidebarOpen(false);
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [setSidebarOpen]);

  useEffect(() => {
    if (sidebarOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [sidebarOpen]);

  const validatePostcode = (value: string) => {
    if (value && !POSTCODE_REGEX.test(value)) {
      setErrors((e) => ({ ...e, postcode: "Invalid UK postcode" }));
    } else {
      setErrors((e) => {
        const { postcode: _unused, ...rest } = e;
        void _unused;
        return rest;
      });
    }
    setFilter("postcode", value);
  };

  const sidebarContent = (
    <div className="flex flex-col gap-5 flex-1">
      <div className="flex items-end justify-between">
        <div className="flex items-end">
          <span className="text-[#1a78f2] text-2xl font-bold font-[family-name:var(--font-poppins)] italic">
            gler
          </span>
          <span className="text-yellow-400 text-xs ml-0.5 mb-2">+</span>
          <span className="text-[#1a78f2] text-base font-medium font-[family-name:var(--font-poppins)] ml-1">
            Admin Panel
          </span>
        </div>
        <button
          onClick={() => setSidebarOpen(false)}
          className="lg:hidden text-[#324054] hover:text-[#1a78f2] transition-colors p-1 -mr-1"
        >
          <X size={20} />
        </button>
      </div>

      <button className="bg-[#d3d8dd] w-full px-4 py-2 rounded-lg text-left text-base font-bold text-black font-[family-name:var(--font-poppins)] hover:bg-[#c5ccd3] transition-colors">
        User Management
      </button>

      <div className="flex flex-col gap-1 lg:hidden">
        {[
          "Service Dashboard",
          "Finance Forecast",
          "Human Resources",
          "Users",
          "Compliances & Verification",
        ].map((item) => (
          <button
            key={item}
            className={`px-3 py-2 rounded-lg text-sm font-medium font-[family-name:var(--font-poppins)] text-left transition-colors ${
              item === "Human Resources"
                ? "text-[#1a78f2] bg-[#e8edf2]"
                : "text-[#313030] hover:bg-[#e8edf2]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="min-h-[20px]">
        {activeFilterCount > 0 && (
          <button
            onClick={() => {
              resetFilters();
              setErrors({});
              toast.success("All filters cleared");
            }}
            className="text-[#1a78f2] text-sm font-medium font-[family-name:var(--font-poppins)] hover:underline cursor-pointer self-start px-3"
          >
            Clear all filters ({activeFilterCount})
          </button>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-[#324054] text-base font-bold font-[family-name:var(--font-poppins)] px-3 py-1">
          Postcode
        </h3>
        <input
          type="text"
          placeholder="ZIP"
          value={filters.postcode}
          onChange={(e) => validatePostcode(e.target.value)}
          maxLength={8}
          className={`border rounded px-3 py-2 text-[#324054] text-base font-medium font-[family-name:var(--font-poppins)] w-full sm:w-[127px] bg-white outline-none transition-colors ${
            errors.postcode
              ? "border-red-500 focus:border-red-500"
              : "border-[#73777f] focus:border-[#1a78f2]"
          }`}
        />
        {errors.postcode && (
          <span className="text-red-500 text-xs font-[family-name:var(--font-poppins)] px-1">
            {errors.postcode}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-[#324054] text-base font-bold font-[family-name:var(--font-poppins)] px-3 py-1">
          Registration Status
        </h3>
        <div className="flex flex-col gap-0.5 px-2.5">
          {["Onboarded", "Rejected"].map((status) => (
            <div key={status} className="py-1.5">
              <Checkbox
                checked={filters.registrationStatus.includes(status)}
                onChange={() =>
                  toggleFilterArray("registrationStatus", status)
                }
                label={status}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-[#324054] text-base font-bold font-[family-name:var(--font-poppins)] px-3 py-1">
          Date Registered
        </h3>
        <div className="flex gap-2">
          <DateInput
            label="Start"
            value={filters.dateStart}
            onChange={(val) => setFilter("dateStart", val)}
          />
          <DateInput
            label="End"
            value={filters.dateEnd}
            onChange={(val) => setFilter("dateEnd", val)}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-[#324054] text-base font-bold font-[family-name:var(--font-poppins)] px-3 py-1">
          Vendor Type
        </h3>
        <div className="flex flex-col gap-0.5 px-2.5">
          {["Independent", "Company"].map((type) => (
            <div key={type} className="py-1.5">
              <Checkbox
                checked={filters.vendorType.includes(type)}
                onChange={() => toggleFilterArray("vendorType", type)}
                label={type}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-1">
        <h3 className="text-[#324054] text-base font-bold font-[family-name:var(--font-poppins)] px-3 py-1">
          Service Offering
        </h3>
        <div className="flex flex-col gap-0.5 px-2.5">
          {["Housekeeping", "Window Cleaning", "Car Valet"].map((service) => (
            <div key={service} className="py-1.5">
              <Checkbox
                checked={filters.serviceOffering.includes(service)}
                onChange={() => toggleFilterArray("serviceOffering", service)}
                label={service}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden lg:flex bg-[#f4f7f9] w-[288px] min-w-[288px] p-4 flex-col rounded-lg overflow-y-auto">
        {sidebarContent}
        <div className="flex justify-center mt-4 shrink-0">
          <button
            onClick={() => toast.success("Filters applied")}
            className="bg-[#1a78f2] text-white text-lg font-medium font-[family-name:var(--font-poppins)] tracking-wide px-8 py-3 rounded-full shadow-[1px_1px_3px_0px_rgba(0,0,0,0.1),5px_3px_6px_0px_rgba(0,0,0,0.09),10px_8px_8px_0px_rgba(0,0,0,0.05)] hover:bg-[#1565d8] active:bg-[#1254b5] transition-colors cursor-pointer"
          >
            Filter
          </button>
        </div>
      </aside>

      <div
        className={`lg:hidden fixed inset-0 z-50 transition-opacity duration-300 ${
          sidebarOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="absolute inset-0 bg-black/40"
          onClick={() => setSidebarOpen(false)}
        />

        <aside
          className={`absolute top-0 left-0 h-full w-[300px] max-w-[85vw] bg-[#f4f7f9] p-4 flex flex-col overflow-y-auto shadow-2xl transition-transform duration-300 ${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          }`}
        >
          {sidebarContent}
          <div className="flex justify-center mt-4 shrink-0 pb-4">
            <button
              onClick={() => {
                setSidebarOpen(false);
                toast.success("Filters applied");
              }}
              className="bg-[#1a78f2] text-white text-lg font-medium font-[family-name:var(--font-poppins)] tracking-wide px-8 py-3 rounded-full shadow-[1px_1px_3px_0px_rgba(0,0,0,0.1),5px_3px_6px_0px_rgba(0,0,0,0.09),10px_8px_8px_0px_rgba(0,0,0,0.05)] hover:bg-[#1565d8] active:bg-[#1254b5] transition-colors w-full cursor-pointer"
            >
              Apply Filters
            </button>
          </div>
        </aside>
      </div>
    </>
  );
}
