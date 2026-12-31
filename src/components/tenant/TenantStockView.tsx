"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Printer, Search } from "lucide-react";
import type { PublicTenantStore } from "@/types/tenant";

export function TenantStockView({
  store,
  basePath,
  previewLimit,
}: {
  store: PublicTenantStore;
  basePath: string;
  previewLimit?: number;
}) {
  const [query, setQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("ALL");

  const { primaryColor, template } = store.theme;
  const isHospital =
    template === "hospital-care" || store.billing.planType === "HOSPITAL_PHARMACY";
  const isWholesale = template === "wholesale-b2b";

  const categories = useMemo(() => {
    const set = new Set<string>();
    store.brands.forEach((b) => {
      if (b.isVisiblePublic && b.category) set.add(b.category);
    });
    return ["ALL", ...Array.from(set)];
  }, [store.brands]);

  const filteredBrands = useMemo(() => {
    const q = query.trim().toLowerCase();
    return store.brands.filter((b) => {
      if (!b.isVisiblePublic) return false;
      if (categoryFilter !== "ALL" && b.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        b.brandName.toLowerCase().includes(q) ||
        b.medicineName.toLowerCase().includes(q) ||
        b.genericSalt.toLowerCase().includes(q) ||
        b.manufacturer.toLowerCase().includes(q)
      );
    });
  }, [store.brands, query, categoryFilter]);

  const visibleRows = previewLimit
    ? filteredBrands.slice(0, previewLimit)
    : filteredBrands;
  const stockHref = basePath ? `${basePath}/stock` : "/stock";

  return (
    <section className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-5 sm:p-6 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900">
            {isHospital
              ? "Hospital Pharmacy PTR / PTC & Stock List"
              : isWholesale
                ? "Wholesale B2B Multi-Brand Catalog"
                : "Available Medicine Brands & Stock"}
          </h2>
          <p className="text-xs text-slate-500 mt-0.5">
            Last Updated: {store.latestStock.updatedAt} &bull; Showing {visibleRows.length} of{" "}
            {filteredBrands.length} items
            {isWholesale
              ? " • Search any salt to compare PTR / MRP across brands & schemes"
              : " • Search generic salt to compare available alternatives"}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-56">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search brand or salt..."
              className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm outline-none focus:border-slate-500"
            />
          </div>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by category"
            className="px-3 py-2 rounded-xl border border-slate-300 text-xs sm:text-sm bg-white"
          >
            {categories.map((cat) => (
              <option key={cat} value={cat}>
                {cat === "ALL" ? "All Categories" : cat}
              </option>
            ))}
          </select>
          {!previewLimit && (
            <button
              type="button"
              onClick={() => window.print()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer print:hidden"
            >
              <Printer className="w-4 h-4" />
              <span>Print List</span>
            </button>
          )}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm text-left">
          <thead className="bg-slate-50 text-slate-600 text-xs uppercase border-b border-slate-200">
            <tr>
              <th className="px-5 py-3">Brand / Medicine</th>
              <th className="px-5 py-3">Generic Salt</th>
              <th className="px-5 py-3">Manufacturer</th>
              {(isHospital || isWholesale) && <th className="px-5 py-3">PTR</th>}
              <th className="px-5 py-3">{isHospital ? "PTC (MRP)" : "MRP"}</th>
              <th className="px-5 py-3">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
            {visibleRows.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-5 py-8 text-center text-slate-500">
                  No matching medicines found. Upload stock via Store Admin Excel import.
                </td>
              </tr>
            ) : (
              visibleRows.map((b) => (
                <tr key={b.id} className="hover:bg-slate-50/70">
                  <td className="px-5 py-3">
                    <div className="font-bold text-slate-900">{b.medicineName}</div>
                    <div className="text-[11px] text-slate-500">{b.category}</div>
                  </td>
                  <td className="px-5 py-3 text-slate-600">{b.genericSalt}</td>
                  <td className="px-5 py-3 text-slate-600">{b.manufacturer}</td>
                  {(isHospital || isWholesale) && (
                    <td className="px-5 py-3 font-semibold text-amber-700">₹{b.ptr.toFixed(2)}</td>
                  )}
                  <td className="px-5 py-3 font-bold text-slate-900">₹{b.ptc.toFixed(2)}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                        b.inStock
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-rose-50 text-rose-700 border border-rose-200"
                      }`}
                    >
                      {b.inStock ? "In Stock" : "Out of Stock"}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {previewLimit && (
        <div className="px-5 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-slate-600">
            Showing preview ({visibleRows.length} of {filteredBrands.length} stocked medicines &bull; Total SKUs:{" "}
            {store.latestStock.totalItems || filteredBrands.length})
          </span>
          <Link
            href={stockHref}
            style={{ backgroundColor: primaryColor }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-white px-4 py-2 rounded-xl shadow-sm hover:opacity-95 transition"
          >
            <span>View More Medicine Stock</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      )}
    </section>
  );
}
