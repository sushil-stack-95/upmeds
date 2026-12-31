"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, Lock, ShieldCheck, Store } from "lucide-react";

export function UnifiedLoginForm({
  scope = "all",
  fixedSubdomain,
  title,
  subtitle,
  redirectAfterLogin,
  backHref = "/",
  backLabel,
}: {
  scope?: "all" | "super_admin" | "store_admin";
  fixedSubdomain?: string;
  title?: string;
  subtitle?: string;
  redirectAfterLogin?: string;
  backHref?: string;
  backLabel?: string;
}) {
  const router = useRouter();
  const [identifier, setIdentifier] = useState(fixedSubdomain || "");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");

    try {
      const mode =
        scope === "super_admin"
          ? "super_admin_login"
          : scope === "store_admin"
            ? "store_login"
            : "login";

      const res = await fetch("/api/auth", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, identifier, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials.");
        return;
      }

      if (redirectAfterLogin) {
        router.push(redirectAfterLogin);
      } else if (data.redirectUrl) {
        router.push(data.redirectUrl);
      }
      router.refresh();
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  const resolvedBackLabel =
    backLabel ||
    (scope === "store_admin" ? "Back to Storefront" : "Back to upmeds.in Home");

  return (
    <div className="max-w-md mx-auto space-y-3">
      <div>
        <Link
          href={backHref}
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-700 hover:text-slate-950 bg-white border border-slate-200 hover:border-slate-300 px-3.5 py-2 rounded-xl shadow-xs transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>{resolvedBackLabel}</span>
        </Link>
      </div>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-6 sm:p-8 space-y-5">
      <div className="flex items-center gap-3">
        <span className="w-10 h-10 rounded-xl bg-brand-700 text-white flex items-center justify-center shrink-0">
          {scope === "super_admin" ? (
            <ShieldCheck className="w-5 h-5" />
          ) : (
            <Store className="w-5 h-5" />
          )}
        </span>
        <div>
          <h1 className="text-lg font-extrabold text-slatebrand">
            {title ||
              (scope === "super_admin"
                ? "Super Admin Login"
                : scope === "store_admin"
                  ? "Store / Hospital Admin Login"
                  : "Portal Login (Store & Super Admin)")}
          </h1>
          <p className="text-xs text-slate-500">
            {subtitle ||
              "Role-based access protected by encrypted session cookies."}
          </p>
        </div>
      </div>

      <form onSubmit={onSubmit} className="space-y-4">
        <div>
          <label htmlFor="auth-id" className="block text-xs font-bold text-slate-700 mb-1">
            {scope === "super_admin"
              ? "Super Admin Email *"
              : "Store Subdomain or Admin Email *"}
          </label>
          <input
            id="auth-id"
            type="text"
            required
            autoComplete="username"
            value={identifier}
            onChange={(e) => setIdentifier(e.target.value)}
            placeholder={
              scope === "super_admin"
                ? "admin@upmeds.in"
                : "sharmamedical or store@example.com"
            }
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-600"
          />
        </div>

        <div>
          <label htmlFor="auth-pass" className="block text-xs font-bold text-slate-700 mb-1">
            Password *
          </label>
          <input
            id="auth-pass"
            type="password"
            required
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm outline-none focus:border-brand-600"
          />
        </div>

        {error && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 px-3 py-2 text-xs font-semibold text-rose-700">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={busy}
          className="w-full inline-flex items-center justify-center gap-2 bg-brand-700 hover:bg-brand-800 text-white font-bold py-3 rounded-xl text-sm shadow transition cursor-pointer disabled:opacity-60"
        >
          <Lock className="w-4 h-4" />
          <span>{busy ? "Signing In..." : "Sign In Securely"}</span>
        </button>
      </form>

      <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
        {scope === "store_admin" ? (
          <a
            href="https://upmeds.in/register"
            className="font-bold text-brand-700 hover:underline"
          >
            Register New Subdomain &rarr;
          </a>
        ) : (
          <Link href="/register" className="font-bold text-brand-700 hover:underline">
            Register New Subdomain &rarr;
          </Link>
        )}
        {scope === "store_admin" ? (
          <a href="https://upmeds.in/" className="font-semibold hover:text-slate-900">
            upmeds.in Main Portal
          </a>
        ) : (
          <Link href="/marketing" className="font-semibold hover:text-slate-900">
            Field Marketing App
          </Link>
        )}
      </div>
      </div>
    </div>
  );
}
