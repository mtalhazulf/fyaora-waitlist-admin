"use client";

import { useState, useEffect } from "react";
import type { ServiceProvider } from "@/types/waitlist";
import {
  X,
  Mail,
  Phone,
  MapPin,
  Calendar,
  User,
  MessageSquare,
  Pencil,
} from "lucide-react";

interface UserDetailsModalProps {
  provider: ServiceProvider | null;
  onClose: () => void;
  onStatusChange: (id: string, status: "Onboarded" | "Rejected") => void;
  onNotesChange: (id: string, notes: string) => void;
}

export default function UserDetailsModal({
  provider,
  onClose,
  onStatusChange,
  onNotesChange,
}: UserDetailsModalProps) {
  const [editingNotes, setEditingNotes] = useState(false);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (provider) {
      setNotes(provider.internalNotes);
      setEditingNotes(false);
    }
  }, [provider]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (provider) {
      window.addEventListener("keydown", handleKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [provider, onClose]);

  if (!provider) return null;

  const handleSaveNotes = () => {
    onNotesChange(provider.id, notes);
    setEditingNotes(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />

      <div className="relative bg-white rounded-xl shadow-2xl w-full max-w-[500px] max-h-[90vh] overflow-y-auto font-[family-name:var(--font-poppins)]">
        <div className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <User size={18} className="text-[#2b3641]" />
              <span className="text-[#2b3641] text-base font-semibold">
                User Details
              </span>
            </div>
            <button
              onClick={onClose}
              className="text-[#88939d] hover:text-[#2b3641] transition-colors p-1 rounded-full hover:bg-gray-100 cursor-pointer"
            >
              <X size={18} />
            </button>
          </div>

          <div className="mt-4 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <h2 className="text-[#2b3641] text-lg font-bold">
                {provider.companyName}
              </h2>
              <div className="flex items-center gap-2 mt-1">
                <Mail size={14} className="text-[#88939d] shrink-0" />
                <span className="text-[#88939d] text-sm truncate">{provider.email}</span>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0 mt-1">
              <span className="px-3 py-1 border border-[#d3d8dd] rounded-full text-xs text-[#2b3641]">
                {provider.customerType}
              </span>
              <span className="px-3 py-1 border border-[#d3d8dd] rounded-full text-xs text-[#2b3641]">
                {provider.inviteStatus}
              </span>
            </div>
          </div>

          <hr className="my-4 border-[#e7e8ea]" />

          <h3 className="text-[#2b3641] text-sm font-bold">
            Contact Information
          </h3>
          <div className="mt-3 grid grid-cols-2 gap-3">
            <div className="flex items-center gap-2">
              <Mail size={14} className="text-[#88939d] shrink-0" />
              <span className="text-sm text-[#2b3641] truncate">
                {provider.contactEmail}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={14} className="text-[#88939d] shrink-0" />
              <span className="text-sm text-[#2b3641] whitespace-nowrap">
                {provider.phoneNumber}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={14} className="text-[#88939d] shrink-0" />
              <span className="text-sm text-[#2b3641]">
                {provider.country}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar size={14} className="text-[#88939d] shrink-0" />
              <span className="text-sm text-[#2b3641] whitespace-nowrap">
                Signed up {provider.signupDate}
              </span>
            </div>
          </div>

          <hr className="my-4 border-[#e7e8ea]" />

          <h3 className="text-[#2b3641] text-sm font-bold">
            Customer Details
          </h3>
          <div className="flex items-center gap-2 mt-2">
            <User size={14} className="text-[#88939d]" />
            <span className="text-sm text-[#2b3641]">
              {provider.vendorType.toLowerCase()}
            </span>
          </div>

          <h3 className="text-[#2b3641] text-sm font-bold mt-4">
            User Details
          </h3>
          <div className="flex flex-wrap gap-2 mt-2">
            {provider.services.map((service) => (
              <span
                key={service}
                className="text-sm text-[#88939d]"
              >
                {service}
              </span>
            ))}
          </div>

          <hr className="my-4 border-[#e7e8ea]" />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <MessageSquare size={14} className="text-[#88939d]" />
              <span className="text-sm font-semibold text-[#2b3641]">
                Internal Notes
              </span>
            </div>
            <button
              onClick={() => {
                if (editingNotes) {
                  handleSaveNotes();
                } else {
                  setEditingNotes(true);
                }
              }}
              className="flex items-center gap-1 text-sm text-[#2b3641] hover:text-[#1a78f2] transition-colors cursor-pointer"
            >
              <Pencil size={14} />
              {editingNotes ? "Save" : "Edit"}
            </button>
          </div>

          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="No Note Added yet"
            disabled={!editingNotes}
            className="mt-2 w-full border border-[#d3d8dd] rounded-lg p-3 text-sm text-[#2b3641] placeholder:text-[#88939d] outline-none resize-y min-h-[80px] disabled:bg-gray-50 disabled:cursor-default focus:border-[#1a78f2] transition-colors"
          />

          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={() => onStatusChange(provider.id, "Onboarded")}
              disabled={provider.status === "Onboarded"}
              className="bg-[#1a78f2] hover:bg-[#1565d8] disabled:opacity-50 disabled:cursor-not-allowed text-white text-base font-medium tracking-wide px-8 py-3 rounded-full shadow-[1px_1px_3px_0px_rgba(0,0,0,0.1),5px_3px_6px_0px_rgba(0,0,0,0.09),10px_8px_8px_0px_rgba(0,0,0,0.05)] transition-colors cursor-pointer"
            >
              Onboard
            </button>
            <button
              onClick={() => onStatusChange(provider.id, "Rejected")}
              disabled={provider.status === "Rejected"}
              className="bg-[#e11b1b] hover:bg-[#c81818] disabled:opacity-50 disabled:cursor-not-allowed text-white text-base font-medium tracking-wide px-8 py-3 rounded-full shadow-[1px_1px_3px_0px_rgba(0,0,0,0.1),5px_3px_6px_0px_rgba(0,0,0,0.09),10px_8px_8px_0px_rgba(0,0,0,0.05)] transition-colors cursor-pointer"
            >
              Reject
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
