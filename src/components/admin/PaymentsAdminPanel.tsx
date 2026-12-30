"use client";

import React, { useMemo, useState } from "react";
import { IndianRupee, Plus } from "lucide-react";
import type {
  PaymentCategory,
  PaymentMode,
  PaymentRecord,
  PaymentStatus,
  TenantStore,
} from "@/types/tenant";

const CATEGORY_LABELS: Record<PaymentCategory, string> = {
  STARTING_SETUP: "Starting Setup & Making",
  FIRST_YEAR_SERVER: "1st Year Server / Domain",
  ANNUAL_RENEWAL: "Annual Renewal (2nd Yr+)",
  SEO_SETUP: "One-Time SEO Setup",
  SEO_RENEWAL: "Annual SEO Maintenance",
  ADDON_SERVICE: "Add-on / Extra Counter / QR",
};

export function PaymentsAdminPanel({
  stores,
  payments,
  setPayments,
}: {
  stores: TenantStore[];
  payments: PaymentRecord[];
  setPayments: React.Dispatch<React.SetStateAction<PaymentRecord[]>>;
}) {
  const [subdomain, setSubdomain] = useState(stores[0]?.subdomain || "");
  const [paymentType, setPaymentType] = useState<PaymentCategory>("ANNUAL_RENEWAL");
  const [serviceLabel, setServiceLabel] = useState("Annual Renewal (Server, Domain & Service)");
  const [amount, setAmount] = useState("4500");
  const [paymentMode, setPaymentMode] = useState<PaymentMode>("UPI");
  const [transactionRef, setTransactionRef] = useState("");
  const [paymentDate, setPaymentDate] = useState(new Date().toISOString().slice(0, 10));
  const [validUntil, setValidUntil] = useState(() => {
    const d = new Date();
    d.setFullYear(d.getFullYear() + 1);
    return d.toISOString().slice(0, 10);
  });
  const [notes, setNotes] = useState("");
  const [storeFilter, setStoreFilter] = useState("ALL");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  function handleCategoryChange(cat: PaymentCategory) {
    setPaymentType(cat);
    const selectedStore = stores.find((s) => s.subdomain === subdomain);
    const isHosp = selectedStore?.billing.planType === "HOSPITAL_PHARMACY";
    if (cat === "STARTING_SETUP") {
      setServiceLabel("Website Making & Compliance Setup");
      setAmount(isHosp ? "27000" : "10000");
    } else if (cat === "FIRST_YEAR_SERVER") {
      setServiceLabel("1st Year Server & Subdomain / Domain");
      setAmount("1500");
    } else if (cat === "ANNUAL_RENEWAL") {
      setServiceLabel("Annual Renewal (Server, Domain & Service)");
      setAmount(isHosp ? "8000" : "4500");
    } else if (cat === "SEO_SETUP") {
      setServiceLabel("One-Time Google SEO Foundation Setup");
      setAmount("2500");
    } else if (cat === "SEO_RENEWAL") {
      setServiceLabel("Annual SEO Maintenance Renewal");
      setAmount(isHosp ? "1500" : "500");
    } else {
      setServiceLabel("Add-on Service (QR Standee / Extra Counter)");
      setAmount("1000");
    }
  }

  async function handleAddPayment(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMsg("");
    setErr("");
    try {
      const res = await fetch("/api/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          subdomain,
          paymentType,
          serviceLabel,
          amount: Number(amount),
          paymentMode,
          transactionRef,
          paymentDate,
          validFrom: paymentDate,
          validUntil,
          notes,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErr(data.error || "Failed to record payment.");
        return;
      }
      setPayments((prev) => [data.payment, ...prev]);
      setTransactionRef("");
      setNotes("");
      setMsg(`Recorded ₹${Number(amount).toLocaleString("en-IN")} payment for ${subdomain}.upmeds.in`);
    } finally {
      setBusy(false);
    }
  }

  async function handleStatusChange(id: string, status: PaymentStatus) {
    const res = await fetch("/api/payments", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status }),
    });
    const data = await res.json();
    if (res.ok && data.payment) {
      setPayments((prev) => prev.map((p) => (p.id === id ? data.payment : p)));
    }
  }

  const filtered = useMemo(() => {
    if (storeFilter === "ALL") return payments;
    return payments.filter((p) => p.subdomain === storeFilter);
  }, [payments, storeFilter]);

  const totalPaid = useMemo(
    () =>
      filtered
        .filter((p) => p.status === "PAID")
        .reduce((acc, p) => acc + p.amount, 0),
    [filtered]
  );

  return (
    <div className="space-y-6">
      {msg && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs font-semibold text-emerald-900">
          {msg}
        </div>
      )}
      {err && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs font-semibold text-rose-800">
          {err}
        </div>
      )}

      <form
        onSubmit={handleAddPayment}
        className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
            <IndianRupee className="w-4 h-4 text-brand-700" />
            <span>Create Payment Record (Starting Setup / Renewal / SEO / Add-on)</span>
          </h2>
          <span className="text-xs font-extrabold text-emerald-700 bg-emerald-50 border border-emerald-200 px-3 py-1 rounded-full">
            Total Paid (Filtered): ₹{totalPaid.toLocaleString("en-IN")}
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs items-end">
          <div className="min-w-0">
            <label className="block font-bold text-slate-700 mb-1">Pharmacy / Hospital *</label>
            <select
              value={subdomain}
              onChange={(e) => setSubdomain(e.target.value)}
              className="w-full h-9 px-3 rounded-xl border border-slate-300 bg-white truncate"
            >
              {stores.map((s) => (
                <option key={s.id} value={s.subdomain}>
                  {s.storeName} ({s.subdomain})
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Service Type *</label>
            <select
              value={paymentType}
              onChange={(e) => handleCategoryChange(e.target.value as PaymentCategory)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
            >
              {Object.entries(CATEGORY_LABELS).map(([k, label]) => (
                <option key={k} value={k}>
                  {label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Service Description *</label>
            <input
              type="text"
              required
              value={serviceLabel}
              onChange={(e) => setServiceLabel(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Amount (₹) *</label>
            <input
              type="number"
              required
              min={1}
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 font-bold"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Payment Mode</label>
            <select
              value={paymentMode}
              onChange={(e) => setPaymentMode(e.target.value as PaymentMode)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300 bg-white"
            >
              <option value="UPI">UPI</option>
              <option value="BANK_TRANSFER">Bank Transfer (NEFT/IMPS)</option>
              <option value="RAZORPAY">Razorpay</option>
              <option value="CASH">Cash</option>
            </select>
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Transaction / UTR Ref</label>
            <input
              type="text"
              value={transactionRef}
              onChange={(e) => setTransactionRef(e.target.value)}
              placeholder="UPI-1234567890"
              className="w-full px-3 py-2 rounded-xl border border-slate-300"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Payment Date</label>
            <input
              type="date"
              value={paymentDate}
              onChange={(e) => setPaymentDate(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-700 mb-1">Valid Until</label>
            <input
              type="date"
              value={validUntil}
              onChange={(e) => setValidUntil(e.target.value)}
              className="w-full px-3 py-2 rounded-xl border border-slate-300"
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs">
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Optional notes (e.g. Paid for Standard Setup + 1st Yr Server)"
            className="flex-1 min-w-60 px-3 py-2 rounded-xl border border-slate-300"
          />
          <button
            type="submit"
            disabled={busy}
            className="inline-flex items-center gap-1.5 bg-brand-700 hover:bg-brand-800 text-white font-bold px-5 py-2.5 rounded-xl cursor-pointer disabled:opacity-60"
          >
            <Plus className="w-4 h-4" />
            <span>{busy ? "Saving..." : "Record Payment"}</span>
          </button>
        </div>
      </form>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-5 py-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h3 className="font-extrabold text-slate-900 text-base">
              Pharmacy &amp; Hospital Payments History ({filtered.length})
            </h3>
            <p className="text-xs text-slate-500">
              Customer stores can also view their own payment records inside their Store Admin panel.
            </p>
          </div>
          <select
            value={storeFilter}
            onChange={(e) => setStoreFilter(e.target.value)}
            aria-label="Filter payments by store"
            className="px-3 py-1.5 rounded-xl border border-slate-300 text-xs bg-white"
          >
            <option value="ALL">All Pharmacies &amp; Hospitals</option>
            {stores.map((s) => (
              <option key={s.id} value={s.subdomain}>
                {s.storeName}
              </option>
            ))}
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-600 uppercase border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Date &amp; Validity</th>
                <th className="px-4 py-3">Store / Hospital</th>
                <th className="px-4 py-3">Service &amp; Type</th>
                <th className="px-4 py-3">Amount &amp; Ref</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filtered.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3">
                    <div className="font-mono font-bold text-slate-800">{p.paymentDate}</div>
                    <div className="text-[11px] text-slate-500">Valid till {p.validUntil}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-bold text-slate-900">{p.storeName}</div>
                    <div className="text-[11px] font-mono text-brand-700">{p.subdomain}.upmeds.in</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="inline-block text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 mb-0.5">
                      {CATEGORY_LABELS[p.paymentType] || p.paymentType}
                    </span>
                    <div className="font-semibold text-slate-800">{p.serviceLabel}</div>
                    {p.notes && <div className="text-[11px] text-slate-500">{p.notes}</div>}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-extrabold text-sm text-emerald-700">
                      ₹{p.amount.toLocaleString("en-IN")}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {p.paymentMode} {p.transactionRef ? `• ${p.transactionRef}` : ""}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <select
                      value={p.status}
                      onChange={(e) => handleStatusChange(p.id, e.target.value as PaymentStatus)}
                      aria-label={`Payment status for ${p.id}`}
                      className="px-2 py-1 rounded-lg border border-slate-300 bg-white text-[11px] font-bold"
                    >
                      <option value="PAID">PAID</option>
                      <option value="PENDING">PENDING</option>
                      <option value="REFUNDED">REFUNDED</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
