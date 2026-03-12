"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { entities } from "@/lib/mock-data";

export function EntitySwitcher() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState(entities[0]);

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 w-full px-3 py-2 rounded-lg hover:bg-slate-100 transition-colors text-left"
      >
        <div className="flex-1 min-w-0">
          <p className="text-sm font-medium text-slate-900 truncate">
            {selected.name}
          </p>
          <p className="text-xs text-slate-500 truncate">{selected.state}</p>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
        />
      </button>
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-10"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute left-0 right-0 top-full mt-1 py-1 bg-white rounded-lg border border-slate-200 shadow-lg z-20">
            <Link
              href="/onboarding"
              className="block px-3 py-2 text-left hover:bg-slate-50 border-b border-slate-100"
              onClick={() => setIsOpen(false)}
            >
              <p className="text-sm font-medium text-sky-600">+ Add new LLC</p>
            </Link>
            {entities.map((entity) => (
              <button
                key={entity.id}
                onClick={() => {
                  setSelected(entity);
                  setIsOpen(false);
                }}
                className={`w-full px-3 py-2 text-left hover:bg-slate-50 transition-colors ${
                  selected.id === entity.id ? "bg-sky-50" : ""
                }`}
              >
                <p className="text-sm font-medium text-slate-900 truncate">
                  {entity.name}
                </p>
                <p className="text-xs text-slate-500 truncate">{entity.state}</p>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
