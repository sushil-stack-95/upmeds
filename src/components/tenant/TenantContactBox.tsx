"use client";

import React, { useState } from "react";
import { Send } from "lucide-react";

export function TenantContactBox({
  subdomain,
  storeName,
  primaryColor,
}: {
  subdomain: string;
  storeName: string;
  primaryColor: string;
}) {
  const [visitorName, setVisitorName] = useState("");
  const [visitorPhone, setVisitorPhone] = useState("");
  const [visitorEmail, setVisitorEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setStatus("sending");
    setErrorMsg("");

    try {
      const res = await fetch(`/api/tenants/${encodeURIComponent(subdomain)}/inquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ visitorName, visitorPhone, visitorEmail, message }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setErrorMsg(data.error || "Could not send message.");
        return;
      }
      setStatus("sent");
      setVisitorName("");
      setVisitorPhone("");
      setVisitorEmail("");
      setMessage("");
    } catch {
      setStatus("error");
      setErrorMsg("Network error. Please try again.");
    }
  }

  return (
    <form onSubmit={onSubmit} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
      <div>
        <h3 className="text-lg font-extrabold text-slate-900">Contact {storeName}</h3>
        <p className="text-xs text-slate-500 mt-0.5">
          Check medicine availability or send an inquiry directly to the store admin.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-3">
        <div>
          <label htmlFor="t-name" className="block text-xs font-bold text-slate-700 mb-1">
            Your Name *
          </label>
          <input
            id="t-name"
            type="text"
            required
            value={visitorName}
            onChange={(e) => setVisitorName(e.target.value)}
            placeholder="Amit Kumar"
            className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-slate-500"
          />
        </div>
        <div>
          <label htmlFor="t-phone" className="block text-xs font-bold text-slate-700 mb-1">
            Mobile Number *
          </label>
          <input
            id="t-phone"
            type="tel"
            required
            value={visitorPhone}
            onChange={(e) => setVisitorPhone(e.target.value)}
            placeholder="98XXXXXXXX"
            className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-slate-500"
          />
        </div>
      </div>

      <div>
        <label htmlFor="t-email" className="block text-xs font-bold text-slate-700 mb-1">
          Email (Optional)
        </label>
        <input
          id="t-email"
          type="email"
          value={visitorEmail}
          onChange={(e) => setVisitorEmail(e.target.value)}
          placeholder="you@example.com"
          className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-slate-500"
        />
      </div>

      <div>
        <label htmlFor="t-msg" className="block text-xs font-bold text-slate-700 mb-1">
          Medicine / Inquiry Message *
        </label>
        <textarea
          id="t-msg"
          rows={3}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Please confirm stock availability..."
          className="w-full px-3.5 py-2 rounded-xl border border-slate-300 text-sm outline-none focus:border-slate-500"
        />
      </div>

      {status === "error" && (
        <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs text-rose-700 font-semibold">
          {errorMsg}
        </div>
      )}

      {status === "sent" && (
        <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-800 font-semibold">
          Inquiry sent to {storeName}! It is now visible inside their Store Admin panel.
        </div>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        style={{ backgroundColor: primaryColor }}
        className="w-full inline-flex items-center justify-center gap-2 text-white font-bold py-3 rounded-xl text-sm shadow transition hover:opacity-95 disabled:opacity-60 cursor-pointer"
      >
        <Send className="w-4 h-4" aria-hidden="true" />
        <span>{status === "sending" ? "Sending..." : "Send Inquiry"}</span>
      </button>
    </form>
  );
}
