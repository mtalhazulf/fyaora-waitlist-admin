"use client";

import { Bell, MessageSquare, Menu } from "lucide-react";
import { useWaitlistStore } from "@/store/waitlistStore";

const navItems = [
  "Service Dashboard",
  "Finance Forecast",
  "Human Resources",
  "Users",
  "Compliances & Verification",
];

export default function TopNavbar() {
  const { setSidebarOpen } = useWaitlistStore();

  return (
    <nav className="bg-[#f4f7f9] flex items-center justify-between px-4 sm:px-6 lg:px-20 py-2 w-full shrink-0">
      <div className="flex items-center gap-3">
        <button
          onClick={() => setSidebarOpen(true)}
          className="lg:hidden text-[#324054] hover:text-[#1a78f2] transition-colors p-1 cursor-pointer"
        >
          <Menu size={24} />
        </button>

        <div className="hidden lg:flex items-center gap-2">
          {navItems.map((item) => (
            <button
              key={item}
              className={`px-3 py-2.5 rounded-full text-sm font-medium font-[family-name:var(--font-poppins)] tracking-wide transition-colors whitespace-nowrap cursor-pointer ${
                item === "Human Resources"
                  ? "text-[#1a78f2]"
                  : "text-[#313030] hover:text-[#1a78f2] hover:bg-[#e8edf2]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="hidden md:flex lg:hidden items-center gap-1 overflow-x-auto no-scrollbar">
          {navItems.map((item) => (
            <button
              key={item}
              className={`px-2 py-2 rounded-full text-xs font-medium font-[family-name:var(--font-poppins)] tracking-wide transition-colors whitespace-nowrap cursor-pointer ${
                item === "Human Resources"
                  ? "text-[#1a78f2]"
                  : "text-[#313030] hover:text-[#1a78f2]"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <span className="md:hidden text-[#1a78f2] text-sm font-medium font-[family-name:var(--font-poppins)]">
          Human Resources
        </span>
      </div>

      <div className="flex items-center gap-4 sm:gap-6 lg:gap-10 h-10">
        <button className="text-[#324054] hover:text-[#1a78f2] transition-colors relative cursor-pointer">
          <Bell size={20} className="sm:w-6 sm:h-6" />
        </button>
        <button className="text-[#324054] hover:text-[#1a78f2] transition-colors cursor-pointer">
          <MessageSquare size={20} className="sm:w-6 sm:h-6" />
        </button>
        <div className="flex items-center gap-2 cursor-pointer hover:opacity-80 transition-opacity">
          <div className="w-8 h-8 rounded-full bg-[#d3d8dd] overflow-hidden shrink-0">
            <div className="w-full h-full bg-gradient-to-br from-blue-400 to-blue-600 rounded-full" />
          </div>
          <div className="hidden sm:flex flex-col text-xs font-[family-name:var(--font-poppins)]">
            <span className="text-[#324054] leading-4">Max Smith</span>
            <span className="text-[#4f6071] leading-3.5">London, UK</span>
          </div>
        </div>
      </div>
    </nav>
  );
}
