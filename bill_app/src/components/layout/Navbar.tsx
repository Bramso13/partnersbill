"use client";

import { Search, Bell, User, Menu } from "lucide-react";

interface NavbarProps {
  onMenuClick?: () => void;
}
import { currentUser } from "@/lib/mock-data";
import Link from "next/link";

export function Navbar({ onMenuClick }: NavbarProps) {
  return (
    <header className="sticky top-0 h-14 bg-white/95 backdrop-blur border-b border-slate-200 flex items-center justify-between px-4 lg:px-6 z-20">
      <button
        onClick={() => onMenuClick?.()}
        className="lg:hidden p-2 -ml-2 rounded-lg hover:bg-slate-100 mr-2 shrink-0"
      >
        <Menu className="w-5 h-5 text-slate-600" />
      </button>
      <div className="flex-1 max-w-xl min-w-0">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
          <input
            type="search"
            placeholder="Search clients, invoices..."
            className="w-full h-9 pl-9 pr-4 rounded-lg border border-slate-200 bg-slate-50 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:border-transparent"
          />
        </div>
      </div>
      <div className="flex items-center gap-4 ml-6">
        <button className="relative p-2 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-700 transition-colors">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-sky-500" />
        </button>
        <Link
          href="/settings"
          className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-slate-100 transition-colors"
        >
          <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center">
            <User className="w-4 h-4 text-slate-600" />
          </div>
          <span className="text-sm font-medium text-slate-700 hidden sm:block">
            {currentUser.name}
          </span>
        </Link>
      </div>
    </header>
  );
}
