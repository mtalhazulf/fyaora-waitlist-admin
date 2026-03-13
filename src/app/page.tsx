"use client";

import { Suspense } from "react";
import TopNavbar from "@/components/TopNavbar";
import Sidebar from "@/components/Sidebar";
import WaitlistTable from "@/components/WaitlistTable";
import { useUrlSync } from "@/hooks/useUrlSync";

function WaitlistPage() {
  useUrlSync();

  return (
    <div className="h-screen bg-white flex flex-col overflow-hidden">
      <TopNavbar />
      <div className="flex flex-1 gap-3 lg:gap-6 p-3 sm:p-4 lg:p-6 min-h-0">
        <Sidebar />
        <WaitlistTable />
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <Suspense>
      <WaitlistPage />
    </Suspense>
  );
}
