"use client";

import React, { useMemo, useState } from "react";
import { Download, KeyRound, Phone, Search, Smartphone, UserPlus } from "lucide-react";
import type {
  MarketingVisit,
  PublicMarketingMember,
  VisitFollowUpStatus,
} from "@/types/marketing";

type MemberWithCount = PublicMarketingMember & {
  visitCount: number;
  convertedCount?: number;
};

export function MarketingTeamPanel({
  members,
  setMembers,
}: {
  members: MemberWithCount[];
  setMembers: React.Dispatch<React.SetStateAction<MemberWithCount[]>>;
}) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");

  // Inline password reset state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState("");

  async function handleAddMember(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setFeedback("");
    try {
      const res = await fetch("/api/marketing/members", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, phone, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not add marketing user.");
        return;
      }
      setMembers((prev) => [{ ...data.member, visitCount: 0 }, ...prev]);
      setName("");
      setEmail("");
      setPhone("");
      setPassword("");
      setFeedback(`Added marketing user ${data.member.name}.`);
    } finally {
      setBusy(false);
    }
  }

  async function handleResetPassword(memberId: string) {
    if (newPassword.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }
    setBusy(true);
    setError("");
    setFeedback("");
    try {
      const res = await fetch("/api/marketing/members", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ memberId, newPassword }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Password update failed.");
        return;
      }
      setMembers((prev) =>
        prev.map((m) => (m.id === memberId ? { ...data.member, visitCount: m.visitCount } : m))
      );
      setEditingId(null);
      setNewPassword("");
      setFeedback(`Password updated for ${data.member.name}.`);
    } finally {
      setBusy(false);
    }
  }

  async function handleToggleStatus(m: MemberWithCount) {
    const nextStatus = m.status === "ACTIVE" ? "DISABLED" : "ACTIVE";
    const res = await fetch("/api/marketing/members", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ memberId: m.id, status: nextStatus }),
    });
    const data = await res.json();
    if (res.ok) {
      setMembers((prev) =>
        prev.map((row) =>
          row.id === m.id ? { ...data.member, visitCount: row.visitCount } : row
        )
      );
    }
  }

  return (
    <div className="space-y-6">
      {feedback && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-xs font-semibold text-emerald-900">
          {feedback}
        </div>
      )}
      {error && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 p-3 text-xs font-semibold text-rose-800">
          {error}
        </div>
      )}

      <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3 text-xs text-emerald-950">
          <span className="w-9 h-9 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
            <Smartphone className="w-4 h-4" />
          </span>
          <div>
            <div className="font-extrabold">Share Field Marketing Android App (.APK) with Team</div>
            <div className="text-emerald-800">
              Direct APK URL: <code>https://upmeds.in/downloads/upmeds-marketing-field.apk</code>
            </div>
          </div>
        </div>
        <a
          href="/downloads/upmeds-marketing-field.apk"
          download="upmeds-marketing-field.apk"
          className="inline-flex items-center gap-1.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl shadow-sm"
        >
          <Download className="w-4 h-4" />
          <span>Download Field App APK</span>
        </a>
      </div>

      <form
        onSubmit={handleAddMember}
        className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4"
      >
        <h2 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
          <UserPlus className="w-4 h-4 text-brand-700" />
          <span>Add Marketing Team Member</span>
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Full Name *"
            className="px-3 py-2 rounded-xl border border-slate-300"
          />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email Address *"
            className="px-3 py-2 rounded-xl border border-slate-300"
          />
          <input
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Phone Number *"
            className="px-3 py-2 rounded-xl border border-slate-300"
          />
          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Password (min 6 chars) *"
            className="px-3 py-2 rounded-xl border border-slate-300"
          />
          <button
            type="submit"
            disabled={busy}
            className="bg-brand-700 hover:bg-brand-800 text-white font-bold px-4 py-2 rounded-xl cursor-pointer disabled:opacity-60"
          >
            Add Rep
          </button>
        </div>
      </form>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <div>
            <h3 className="font-extrabold text-slate-900 text-base">
              Marketing Team Directory ({members.length})
            </h3>
            <p className="text-xs text-slate-500">
              Table 1: Registered marketing users (passwords stored securely hashed; Admin can update anytime).
            </p>
          </div>
        </div>
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-slate-600 uppercase border-b border-slate-200">
            <tr>
              <th className="px-5 py-3">Marketing Member &amp; Referral Code</th>
              <th className="px-5 py-3">Email &amp; Phone</th>
              <th className="px-5 py-3">Visits / Converted</th>
              <th className="px-5 py-3">Status</th>
              <th className="px-5 py-3">Admin Password Control</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {members.map((m) => (
              <tr key={m.id} className="hover:bg-slate-50/70">
                <td className="px-5 py-3">
                  <div className="font-bold text-slate-900 text-sm">{m.name}</div>
                  <div className="inline-block text-[11px] font-mono font-bold text-brand-700 bg-brand-50 px-2 py-0.5 rounded mt-0.5">
                    {m.referralCode}
                  </div>
                </td>
                <td className="px-5 py-3">
                  <div className="font-semibold text-slate-800">{m.email}</div>
                  <div className="text-slate-600">{m.phone}</div>
                </td>
                <td className="px-5 py-3 font-extrabold text-brand-700">
                  {m.visitCount} Visits
                  <div className="text-[11px] font-semibold text-emerald-700">
                    {m.convertedCount || 0} Converted
                  </div>
                </td>
                <td className="px-5 py-3">
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(m)}
                    className={`text-[11px] font-bold px-2.5 py-1 rounded-full cursor-pointer ${
                      m.status === "ACTIVE"
                        ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                        : "bg-rose-50 text-rose-700 border border-rose-200"
                    }`}
                  >
                    {m.status}
                  </button>
                </td>
                <td className="px-5 py-3">
                  {editingId === m.id ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="password"
                        minLength={6}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        placeholder="New password (6+ chars)"
                        className="px-2.5 py-1.5 rounded-lg border border-slate-300 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => handleResetPassword(m.id)}
                        className="bg-brand-700 text-white font-bold px-2.5 py-1.5 rounded-lg text-xs cursor-pointer"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setEditingId(null);
                          setNewPassword("");
                        }}
                        className="text-slate-500 font-semibold px-2 py-1.5 text-xs cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setEditingId(m.id);
                        setNewPassword("");
                      }}
                      className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-3 py-1.5 rounded-lg text-xs cursor-pointer"
                    >
                      <KeyRound className="w-3.5 h-3.5" />
                      <span>Update Password</span>
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function MarketingVisitsPanel({
  members,
  visits,
  setVisits,
}: {
  members: MemberWithCount[];
  visits: MarketingVisit[];
  setVisits: React.Dispatch<React.SetStateAction<MarketingVisit[]>>;
}) {
  const [memberFilter, setMemberFilter] = useState("ALL");
  const [dateFilter, setDateFilter] = useState("");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return visits.filter((v) => {
      if (memberFilter !== "ALL" && v.marketingMemberId !== memberFilter) return false;
      if (dateFilter && v.visitDate !== dateFilter) return false;
      if (!q) return true;
      return (
        v.customerName.toLowerCase().includes(q) ||
        v.customerPhone.toLowerCase().includes(q) ||
        v.shopName.toLowerCase().includes(q) ||
        v.shopAddress.toLowerCase().includes(q) ||
        v.marketingMemberName.toLowerCase().includes(q) ||
        v.notes.toLowerCase().includes(q)
      );
    });
  }, [visits, memberFilter, dateFilter, query]);

  async function updateStatus(visitId: string, followUpStatus: VisitFollowUpStatus) {
    const res = await fetch("/api/marketing/visits", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visitId, followUpStatus }),
    });
    const data = await res.json();
    if (res.ok && data.visit) {
      setVisits((prev) => prev.map((v) => (v.id === visitId ? data.visit : v)));
    }
  }

  function exportCsv() {
    const headers = [
      "Visit Date",
      "Marketing Rep Name",
      "Marketing Rep Phone",
      "Customer Name",
      "Customer Phone",
      "Customer Email",
      "Dukan Name",
      "Dukan Address",
      "Status",
      "Notes",
    ];
    const escape = (val: string) => `"${String(val || "").replace(/"/g, '""')}"`;
    const rows = filtered.map((v) =>
      [
        v.visitDate,
        v.marketingMemberName,
        v.marketingMemberPhone,
        v.customerName,
        v.customerPhone,
        v.customerEmail || "",
        v.shopName,
        v.shopAddress,
        v.followUpStatus,
        v.notes,
      ]
        .map(escape)
        .join(",")
    );
    const csv = [headers.join(","), ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `upmeds-marketing-visits-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
      <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-extrabold text-slate-900">
            Daily Customer Visits &amp; Shop Search Log ({filtered.length})
          </h2>
          <p className="text-xs text-slate-500">
            Table 2: Linked to Marketing Team member reference with customer info, dukan photo, and notes.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <select
            value={memberFilter}
            onChange={(e) => setMemberFilter(e.target.value)}
            aria-label="Filter by marketing member"
            className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white"
          >
            <option value="ALL">All Marketing Reps</option>
            {members.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name} ({m.visitCount})
              </option>
            ))}
          </select>

          <input
            type="date"
            value={dateFilter}
            onChange={(e) => setDateFilter(e.target.value)}
            aria-label="Filter by visit date"
            className="px-3 py-1.5 rounded-xl border border-slate-300"
          />

          <div className="relative">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search customer, dukan, rep..."
              className="pl-8 pr-3 py-1.5 rounded-xl border border-slate-300"
            />
          </div>

          <button
            type="button"
            onClick={exportCsv}
            className="inline-flex items-center gap-1.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold px-3 py-1.5 rounded-xl cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs">
          <thead className="bg-slate-50 text-slate-600 uppercase border-b border-slate-200">
            <tr>
              <th className="px-4 py-3">Date &amp; Rep Reference</th>
              <th className="px-4 py-3">Customer Contact</th>
              <th className="px-4 py-3">Dukan Name &amp; Address</th>
              <th className="px-4 py-3">Dukan Photo</th>
              <th className="px-4 py-3">Notes &amp; Follow-Up</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filtered.length === 0 ? (
              <tr>
                <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                  No customer visits match the current filter.
                </td>
              </tr>
            ) : (
              filtered.map((v) => (
                <tr key={v.id} className="hover:bg-slate-50/70">
                  <td className="px-4 py-3">
                    <div className="font-mono font-bold text-slate-800">{v.visitDate}</div>
                    <div className="font-bold text-brand-700 mt-1">{v.marketingMemberName}</div>
                    <div className="text-[11px] text-slate-500">{v.marketingMemberPhone}</div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-bold text-slate-900">{v.customerName}</div>
                    <a
                      href={`tel:${v.customerPhone}`}
                      className="inline-flex items-center gap-1 text-brand-700 font-semibold"
                    >
                      <Phone className="w-3 h-3" />
                      <span>{v.customerPhone}</span>
                    </a>
                    {v.customerEmail && (
                      <div className="text-[11px] text-slate-500">{v.customerEmail}</div>
                    )}
                  </td>
                  <td className="px-4 py-3">
                    <div className="font-bold text-slate-900">{v.shopName}</div>
                    <div className="text-slate-600 max-w-xs">{v.shopAddress}</div>
                  </td>
                  <td className="px-4 py-3">
                    {v.shopPhotoUrl ? (
                      <a href={v.shopPhotoUrl} target="_blank" rel="noopener noreferrer">
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={v.shopPhotoUrl}
                          alt={v.shopName}
                          className="w-14 h-14 rounded-lg object-cover border border-slate-200"
                        />
                      </a>
                    ) : (
                      <span className="text-slate-400">No photo</span>
                    )}
                  </td>
                  <td className="px-4 py-3 max-w-xs space-y-1.5">
                    <select
                      value={v.followUpStatus}
                      onChange={(e) =>
                        updateStatus(v.id, e.target.value as VisitFollowUpStatus)
                      }
                      aria-label={`Follow-up status for ${v.shopName}`}
                      className="px-2 py-1 rounded-lg border border-slate-300 bg-white text-[11px] font-bold"
                    >
                      <option value="NEW">NEW</option>
                      <option value="FOLLOW_UP">FOLLOW_UP</option>
                      <option value="DEMO_SENT">DEMO_SENT</option>
                      <option value="CONVERTED">CONVERTED</option>
                    </select>
                    <p className="text-slate-600 whitespace-pre-wrap">{v.notes || "—"}</p>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
