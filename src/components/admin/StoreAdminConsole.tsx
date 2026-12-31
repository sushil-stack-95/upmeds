"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  Download,
  FileSpreadsheet,
  GraduationCap,
  Inbox,
  IndianRupee,
  Lock,
  LogOut,
  Palette,
  Plus,
  QrCode,
  ShoppingBag,
  Sparkles,
  Stethoscope,
  Trash2,
} from "lucide-react";
import type { EcommerceOrder, PaymentRecord, TenantStore, ThemeTemplate } from "@/types/tenant";
import type { UserRole } from "@/lib/rbacAuth";
import { GALLERY_PRESET_IMAGES, resolveGalleryImage, THEME_PRESETS } from "@/config/themes";
import { StoreDoctorPortfolioTab } from "@/components/admin/StoreDoctorPortfolioTab";
import { StoreEcommerceAdminTab } from "@/components/admin/StoreEcommerceAdminTab";

type AdminTab =
  | "theme"
  | "brands"
  | "arrivals"
  | "doctors"
  | "portfolio"
  | "shop"
  | "inquiries"
  | "payments";

export function StoreAdminConsole({
  initialStore,
  initialPayments,
  initialOrders,
  orderEngine,
  basePath,
  userRole,
}: {
  initialStore: TenantStore;
  initialPayments: PaymentRecord[];
  initialOrders: EcommerceOrder[];
  orderEngine: string;
  basePath: string;
  userRole: UserRole;
}) {
  const router = useRouter();
  const [store, setStore] = useState<TenantStore>(initialStore);
  const [orders, setOrders] = useState<EcommerceOrder[]>(initialOrders);
  const [tab, setTab] = useState<AdminTab>(
    initialStore.billing.planType === "DOCTOR_PORTFOLIO" ? "portfolio" : "theme"
  );
  const isDoctorPlan =
    store.billing.planType === "DOCTOR_PORTFOLIO" ||
    store.theme.template === "doctor-portfolio";
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Self-service password change state
  const [currentPwd, setCurrentPwd] = useState("");
  const [newPwd, setNewPwd] = useState("");
  const [pwdBusy, setPwdBusy] = useState(false);

  // Theme & profile form
  const [template, setTemplate] = useState<ThemeTemplate>(store.theme.template);
  const [primaryColor, setPrimaryColor] = useState(store.theme.primaryColor);
  const [accentColor, setAccentColor] = useState(store.theme.accentColor);
  const [surfaceMode, setSurfaceMode] = useState(store.theme.surfaceMode);
  const [tagline, setTagline] = useState(store.theme.tagline);
  const [storeName, setStoreName] = useState(store.storeName);
  const [ownerName, setOwnerName] = useState(store.owner.name);
  const [pharmacistName, setPharmacistName] = useState(store.pharmacist.name);
  const [pharmacistRegNo, setPharmacistRegNo] = useState(store.pharmacist.regNo);
  const [address, setAddress] = useState(store.location.address);
  const [galleryItems, setGalleryItems] = useState(store.gallery || []);
  const [is24x7Pharmacy, setIs24x7Pharmacy] = useState(
    store.hospitalOps?.is24x7Pharmacy ?? true
  );
  const [emergencyPhone, setEmergencyPhone] = useState(
    store.hospitalOps?.emergencyPhone || store.contactPhone
  );
  const [dutyPharmacistDesk, setDutyPharmacistDesk] = useState(
    store.hospitalOps?.dutyPharmacistDesk ||
      `24x7 IPD & Emergency Counter • Reg: ${store.pharmacist.regNo}`
  );
  const [tpaPanelsText, setTpaPanelsText] = useState(
    (
      store.hospitalOps?.tpaPanels || [
        "Ayushman Bharat (PM-JAY)",
        "CGHS",
        "ECHS",
        "Star Health",
        "HDFC ERGO",
      ]
    ).join(", ")
  );
  const [galTitle, setGalTitle] = useState("");
  const [galCaption, setGalCaption] = useState("");
  const [galImageUrl, setGalImageUrl] = useState(GALLERY_PRESET_IMAGES[0].url);

  // Single Brand form
  const [brandName, setBrandName] = useState("");
  const [medicineName, setMedicineName] = useState("");
  const [genericSalt, setGenericSalt] = useState("");
  const [manufacturer, setManufacturer] = useState("");
  const [category, setCategory] = useState("General");
  const [ptr, setPtr] = useState("");
  const [ptc, setPtc] = useState("");

  // New Arrival form
  const [naBrand, setNaBrand] = useState("");
  const [naProduct, setNaProduct] = useState("");
  const [naSalt, setNaSalt] = useState("");
  const [naMfr, setNaMfr] = useState("");

  // Doctor form (includes private admin-only fields)
  const [docName, setDocName] = useState("");
  const [docDegree, setDocDegree] = useState("");
  const [docDept, setDocDept] = useState("");
  const [docTiming, setDocTiming] = useState("10:00 AM – 2:00 PM");
  const [docFees, setDocFees] = useState("₹500");
  const [docAddress, setDocAddress] = useState("");
  const [docMobile, setDocMobile] = useState("");
  const [docEmergency, setDocEmergency] = useState("");

  const storefrontHref = basePath || "/";
  const qrHref = basePath ? `${basePath}/qr` : "/qr";

  function flash(msg: string) {
    setNotice(msg);
    setError("");
  }

  async function changeOwnPassword(e: React.FormEvent) {
    e.preventDefault();
    if (newPwd.length < 6) {
      setError("New password must be at least 6 characters.");
      return;
    }
    setPwdBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/tenants/${encodeURIComponent(store.subdomain)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          currentPassword: userRole === "SUPER_ADMIN" ? undefined : currentPwd,
          newAdminPassword: newPwd,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not update password.");
        return;
      }
      setCurrentPwd("");
      setNewPwd("");
      flash("Login password updated! Use your new password on your next sign-in.");
    } finally {
      setPwdBusy(false);
    }
  }

  async function saveThemeAndProfile(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/tenants/${encodeURIComponent(store.subdomain)}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          storeName,
          owner: { ...store.owner, name: ownerName },
          pharmacist: { ...store.pharmacist, name: pharmacistName, regNo: pharmacistRegNo },
          location: { ...store.location, address },
          gallery: galleryItems,
          theme: { template, primaryColor, accentColor, surfaceMode, tagline },
          hospitalOps:
            template === "hospital-care"
              ? {
                  is24x7Pharmacy,
                  emergencyPhone,
                  dutyPharmacistDesk,
                  tpaPanels: tpaPanelsText
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                }
              : store.hospitalOps,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to save.");
        return;
      }
      setStore(data.store);
      flash("Theme, colors, and compliance profile updated! Open storefront to view changes.");
    } finally {
      setBusy(false);
    }
  }

  async function handleExcelUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch(`/api/tenants/${encodeURIComponent(store.subdomain)}/brands`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Excel upload failed.");
        return;
      }
      setStore(data.store);
      flash(`Imported ${data.importedCount} rows from ${file.name} and updated stock date.`);
    } finally {
      setBusy(false);
      e.target.value = "";
    }
  }

  function downloadSampleCsv() {
    const csv = [
      "Brand Name,Medicine Name,Generic Salt,Manufacturer,Category,PTR,PTC,InStock",
      "Dolo 650,Dolo 650 Tablet (15s),Paracetamol 650mg,Micro Labs,Fever,24.50,33.76,true",
      "Augmentin 625,Augmentin 625 Duo (10s),Amoxycillin + Clavulanic Acid,GSK,Antibiotic,162.50,204.00,true",
      "Pantocid IV,Pantocid IV 40mg Vial,Pantoprazole 40mg,Sun Pharma,IPD Gastro,38.40,54.00,true",
    ].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${store.subdomain}-sample-stock.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function downloadCurrentStockCsv() {
    const rows = [
      "Brand Name,Medicine Name,Generic Salt,Manufacturer,Category,PTR,PTC,InStock,UpdatedAt",
      ...store.brands.map((b) =>
        [
          b.brandName,
          b.medicineName,
          b.genericSalt,
          b.manufacturer,
          b.category,
          b.ptr.toFixed(2),
          b.ptc.toFixed(2),
          String(b.inStock),
          b.updatedAt,
        ]
          .map((v) => `"${String(v).replace(/"/g, '""')}"`)
          .join(",")
      ),
    ].join("\n");
    const blob = new Blob([rows], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${store.subdomain}-stock-backup-${store.latestStock.updatedAt || "latest"}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  }

  async function addSingleBrand(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const res = await fetch(`/api/tenants/${encodeURIComponent(store.subdomain)}/brands`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brandName,
          medicineName: medicineName || brandName,
          genericSalt,
          manufacturer,
          category,
          ptr: Number(ptr) || 0,
          ptc: Number(ptc) || 0,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not add brand.");
        return;
      }
      setStore(data.store);
      setBrandName("");
      setMedicineName("");
      setGenericSalt("");
      setManufacturer("");
      setPtr("");
      setPtc("");
      flash("Medicine brand added to catalog.");
    } finally {
      setBusy(false);
    }
  }

  async function deleteBrand(id: string) {
    const res = await fetch(
      `/api/tenants/${encodeURIComponent(store.subdomain)}/brands?id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    const data = await res.json();
    if (res.ok) {
      setStore(data.store);
      flash("Brand removed.");
    }
  }

  async function addNewArrival(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch(`/api/tenants/${encodeURIComponent(store.subdomain)}/new-arrivals`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          brandName: naBrand,
          productName: naProduct || naBrand,
          genericSalt: naSalt,
          manufacturer: naMfr,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to add arrival.");
        return;
      }
      setStore(data.store);
      setNaBrand("");
      setNaProduct("");
      setNaSalt("");
      setNaMfr("");
      flash("New Brand Arrival created with auto-SEO route & sitemap entry!");
    } finally {
      setBusy(false);
    }
  }

  async function deleteArrival(id: string) {
    const res = await fetch(
      `/api/tenants/${encodeURIComponent(store.subdomain)}/new-arrivals?id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    const data = await res.json();
    if (res.ok) {
      setStore(data.store);
      flash("New arrival removed.");
    }
  }

  async function addDoctor(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    try {
      const res = await fetch(`/api/tenants/${encodeURIComponent(store.subdomain)}/doctors`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: docName,
          degree: docDegree,
          department: docDept,
          opdTiming: docTiming,
          fees: docFees,
          homeAddress: docAddress,
          contactNumber: docMobile,
          emergencyContact: docEmergency,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Failed to add doctor.");
        return;
      }
      setStore(data.store);
      setDocName("");
      setDocDegree("");
      setDocDept("");
      setDocAddress("");
      setDocMobile("");
      setDocEmergency("");
      flash("Doctor added. Private phone & address remain hidden from public visitors.");
    } finally {
      setBusy(false);
    }
  }

  async function deleteDoctor(id: string) {
    const res = await fetch(
      `/api/tenants/${encodeURIComponent(store.subdomain)}/doctors?id=${encodeURIComponent(id)}`,
      { method: "DELETE" }
    );
    const data = await res.json();
    if (res.ok) {
      setStore(data.store);
      flash("Doctor removed.");
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <Link
              href={storefrontHref}
              className="inline-flex items-center gap-1 text-xs font-bold text-slate-600 hover:text-slate-900 bg-slate-100 px-3 py-2 rounded-xl"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Storefront</span>
            </Link>
            <div>
              <h1 className="font-extrabold text-slate-900 text-sm sm:text-base">
                {store.storeName} — Admin Panel
              </h1>
              <div className="text-[11px] font-mono text-brand-700">
                {store.subdomain}.upmeds.in &bull; Role: {userRole}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={qrHref}
              className="inline-flex items-center gap-1.5 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 px-3 py-2 rounded-xl"
            >
              <QrCode className="w-3.5 h-3.5" />
              <span>A4 QR Poster</span>
            </Link>
            {userRole === "SUPER_ADMIN" && (
              <Link
                href="/super-admin"
                className="inline-flex items-center gap-1.5 text-xs font-bold bg-slatebrand text-white px-3 py-2 rounded-xl"
              >
                <span>Super Admin</span>
              </Link>
            )}
            <button
              type="button"
              onClick={async () => {
                await fetch("/api/auth", { method: "DELETE" });
                router.push(basePath ? `${basePath}/admin` : "/admin");
                router.refresh();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white px-3 py-2 rounded-xl cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        {notice && (
          <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3.5 text-xs sm:text-sm font-semibold text-emerald-900">
            {notice}
          </div>
        )}
        {error && (
          <div className="rounded-xl bg-rose-50 border border-rose-200 p-3.5 text-xs sm:text-sm font-semibold text-rose-800">
            {error}
          </div>
        )}

        {/* Admin Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            {
              id: "portfolio" as const,
              label: store.doctorPortfolio?.enabled ? "Doctor Portfolio (Live)" : "Doctor Portfolio",
              icon: GraduationCap,
              show: true,
            },
            {
              id: "theme" as const,
              label: isDoctorPlan ? "Theme & Password" : "Theme & Profile",
              icon: Palette,
              show: true,
            },
            {
              id: "brands" as const,
              label: `Excel & Brands (${store.brands.length})`,
              icon: FileSpreadsheet,
              show: !isDoctorPlan || userRole === "SUPER_ADMIN",
            },
            {
              id: "arrivals" as const,
              label: `New Arrivals SEO (${store.newArrivals.length})`,
              icon: Sparkles,
              show: !isDoctorPlan || userRole === "SUPER_ADMIN",
            },
            {
              id: "doctors" as const,
              label: `Hospital Doctors (${store.doctors.length})`,
              icon: Stethoscope,
              show: !isDoctorPlan || userRole === "SUPER_ADMIN",
            },
            {
              id: "shop" as const,
              label: store.billing?.ecommerceEnabled
                ? `Online Shop (${store.ecommerce?.products?.length || 0})`
                : "Online Shop (Locked)",
              icon: ShoppingBag,
              show: Boolean(store.billing?.ecommerceEnabled) || !isDoctorPlan || userRole === "SUPER_ADMIN",
            },
            {
              id: "inquiries" as const,
              label: `Inquiries (${store.inquiries.length})`,
              icon: Inbox,
              show: true,
            },
            {
              id: "payments" as const,
              label: `Payments History (${initialPayments.length})`,
              icon: IndianRupee,
              show: true,
            },
          ]
            .filter((item) => item.show)
            .map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold border transition cursor-pointer ${
                  tab === item.id
                    ? "bg-brand-700 text-white border-brand-700 shadow-sm"
                    : "bg-white text-slate-700 border-slate-200 hover:bg-slate-100"
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        {/* TAB 1: THEME & PROFILE */}
        {tab === "theme" && (
          <>
          <form
            onSubmit={saveThemeAndProfile}
            className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-6"
          >
            <h2 className="text-lg font-extrabold text-slate-900">
              Customize Subdomain Theme, Layout &amp; Compliance Info
            </h2>

            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Layout Template</label>
                <select
                  value={template}
                  onChange={(e) => setTemplate(e.target.value as ThemeTemplate)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                >
                  <option value="retail-classic">Retail Classic</option>
                  <option value="retail-modern">Retail Modern</option>
                  <option value="wholesale-b2b">Wholesale B2B</option>
                  <option value="hospital-care">Hospital Care</option>
                  <option value="doctor-portfolio">Doctor Portfolio</option>
                  <option value="doctor-portfolio">Doctor Portfolio</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Surface Style</label>
                <select
                  value={surfaceMode}
                  onChange={(e) => setSurfaceMode(e.target.value as "light" | "warm" | "clinical")}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs bg-white"
                >
                  <option value="light">Clean Light</option>
                  <option value="clinical">Clinical Blue Tint</option>
                  <option value="warm">Warm Wholesale Tint</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Primary Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-9 h-9 rounded border border-slate-300"
                  />
                  <input
                    type="text"
                    value={primaryColor}
                    onChange={(e) => setPrimaryColor(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Accent Color</label>
                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="w-9 h-9 rounded border border-slate-300"
                  />
                  <input
                    type="text"
                    value={accentColor}
                    onChange={(e) => setAccentColor(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-xs font-mono"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="font-bold text-slate-600">Quick Presets:</span>
              {THEME_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPrimaryColor(p.primaryColor);
                    setAccentColor(p.accentColor);
                    setSurfaceMode(p.surfaceMode);
                  }}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer"
                >
                  <span style={{ backgroundColor: p.primaryColor }} className="w-3 h-3 rounded-full" />
                  <span>{p.name}</span>
                </button>
              ))}
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-sm border-t border-slate-100 pt-5">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Store / Hospital Name</label>
                <input
                  type="text"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Hero Tagline</label>
                <input
                  type="text"
                  value={tagline}
                  onChange={(e) => setTagline(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Owner / Proprietor Name</label>
                <input
                  type="text"
                  value={ownerName}
                  onChange={(e) => setOwnerName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Pharmacist Name</label>
                <input
                  type="text"
                  value={pharmacistName}
                  onChange={(e) => setPharmacistName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Pharmacist Reg No</label>
                <input
                  type="text"
                  value={pharmacistRegNo}
                  onChange={(e) => setPharmacistRegNo(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Shop Address</label>
                <input
                  type="text"
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
            </div>

            {template === "hospital-care" && (
              <div className="border-t border-slate-100 pt-5 space-y-4">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    Hospital 24&times;7 Emergency &amp; Cashless TPA Panels
                  </h3>
                  <p className="text-xs text-slate-500">
                    Displayed prominently on Hospital Pharmacy storefronts for OPD/IPD attendants.
                  </p>
                </div>
                <div className="grid sm:grid-cols-2 gap-4 text-sm">
                  <label className="flex items-center gap-2 text-xs font-bold text-slate-800 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={is24x7Pharmacy}
                      onChange={(e) => setIs24x7Pharmacy(e.target.checked)}
                      className="accent-rose-700"
                    />
                    <span>Show &ldquo;24&times;7 IPD &amp; Emergency Pharmacy Open&rdquo; Badge</span>
                  </label>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Emergency / Trauma Pharmacy Phone
                    </label>
                    <input
                      type="text"
                      value={emergencyPhone}
                      onChange={(e) => setEmergencyPhone(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Duty Pharmacist / Shift Note
                    </label>
                    <input
                      type="text"
                      value={dutyPharmacistDesk}
                      onChange={(e) => setDutyPharmacistDesk(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      Cashless TPA / Govt Panels (comma separated)
                    </label>
                    <input
                      type="text"
                      value={tpaPanelsText}
                      onChange={(e) => setTpaPanelsText(e.target.value)}
                      placeholder="Ayushman Bharat (PM-JAY), CGHS, Star Health"
                      className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                    />
                  </div>
                </div>
              </div>
            )}

            <div className="border-t border-slate-100 pt-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    Store &amp; Facility Gallery Photos ({galleryItems.length})
                  </h3>
                  <p className="text-xs text-slate-500">
                    Add custom image URLs or pick verified pharmacy presets shown on homepage &amp; /gallery.
                  </p>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {galleryItems.map((g, idx) => (
                  <div
                    key={g.id}
                    className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50 flex flex-col justify-between"
                  >
                    <img
                      src={resolveGalleryImage(g.imageUrl, idx, template === "hospital-care")}
                      alt={g.title}
                      className="w-full h-24 object-cover"
                    />
                    <div className="p-2.5 flex items-start justify-between gap-2 text-xs">
                      <div className="min-w-0">
                        <div className="font-bold text-slate-900 truncate">{g.title}</div>
                        <div className="text-[11px] text-slate-500 truncate">{g.caption}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          setGalleryItems((prev) => prev.filter((item) => item.id !== g.id))
                        }
                        aria-label={`Remove ${g.title}`}
                        className="text-rose-600 hover:text-rose-800 shrink-0 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs bg-slate-50 border border-slate-200 rounded-xl p-3">
                <input
                  type="text"
                  value={galTitle}
                  onChange={(e) => setGalTitle(e.target.value)}
                  placeholder="Photo Title (e.g. Front Counter)"
                  className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
                />
                <input
                  type="text"
                  value={galCaption}
                  onChange={(e) => setGalCaption(e.target.value)}
                  placeholder="Short Caption"
                  className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
                />
                <input
                  type="text"
                  value={galImageUrl}
                  onChange={(e) => setGalImageUrl(e.target.value)}
                  placeholder="Image URL or /gallery/..."
                  className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
                />
                <div className="flex gap-2">
                  <select
                    value={
                      GALLERY_PRESET_IMAGES.some((p) => p.url === galImageUrl) ? galImageUrl : ""
                    }
                    onChange={(e) => {
                      if (e.target.value) setGalImageUrl(e.target.value);
                    }}
                    className="flex-1 px-2 py-2 rounded-lg border border-slate-300 bg-white"
                  >
                    <option value="">Preset Photo...</option>
                    {GALLERY_PRESET_IMAGES.map((p) => (
                      <option key={p.url} value={p.url}>
                        {p.label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    onClick={() => {
                      if (!galTitle.trim()) return;
                      setGalleryItems((prev) => [
                        ...prev,
                        {
                          id: `gal_${Date.now()}`,
                          title: galTitle.trim(),
                          caption: galCaption.trim(),
                          imageUrl: galImageUrl.trim(),
                        },
                      ]);
                      setGalTitle("");
                      setGalCaption("");
                    }}
                    className="px-3 py-2 rounded-lg bg-slate-900 text-white font-bold cursor-pointer shrink-0"
                  >
                    + Add
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={busy}
              className="bg-brand-700 hover:bg-brand-800 text-white font-bold px-6 py-3 rounded-xl text-sm shadow cursor-pointer disabled:opacity-60"
            >
              {busy ? "Saving..." : "Save Theme & Profile"}
            </button>
          </form>

          {/* Self-Service Login Password Update */}
          <form
            onSubmit={changeOwnPassword}
            className="mt-6 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4"
          >
            <div>
              <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                <Lock className="w-4 h-4 text-brand-700" />
                <span>Update Account Login Password</span>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                {userRole === "SUPER_ADMIN"
                  ? "Super Admin can set a new password directly for this subdomain."
                  : "Enter your current password and choose a new password (min 6 characters)."}
              </p>
            </div>
            <div className="grid sm:grid-cols-3 gap-3 text-sm items-end">
              {userRole !== "SUPER_ADMIN" && (
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Current Password *
                  </label>
                  <input
                    type="password"
                    required
                    value={currentPwd}
                    onChange={(e) => setCurrentPwd(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                  />
                </div>
              )}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  New Password *
                </label>
                <input
                  type="password"
                  required
                  minLength={6}
                  value={newPwd}
                  onChange={(e) => setNewPwd(e.target.value)}
                  placeholder="Min 6 characters"
                  className="w-full px-3 py-2 rounded-xl border border-slate-300 text-sm"
                />
              </div>
              <div>
                <button
                  type="submit"
                  disabled={pwdBusy}
                  className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white font-bold px-5 py-2.5 rounded-xl text-xs shadow cursor-pointer disabled:opacity-60"
                >
                  {pwdBusy ? "Updating..." : "Update Password"}
                </button>
              </div>
            </div>
          </form>
        </>
        )}

        {/* TAB 2: EXCEL UPLOAD + SINGLE CRUD */}
        {tab === "brands" && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  Bulk Upload Medicine Stock &amp; PTR/PTC (.xlsx or .csv)
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Automatically parses Excel/CSV rows and updates your weekly stock date.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={downloadSampleCsv}
                  className="inline-flex items-center gap-1.5 text-xs font-bold bg-slate-100 hover:bg-slate-200 text-slate-800 px-3.5 py-2.5 rounded-xl cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Sample CSV</span>
                </button>
                <button
                  type="button"
                  onClick={downloadCurrentStockCsv}
                  className="inline-flex items-center gap-1.5 text-xs font-bold bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 px-3.5 py-2.5 rounded-xl cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Export Live Stock CSV</span>
                </button>
                <label className="inline-flex items-center gap-1.5 text-xs font-bold bg-brand-700 hover:bg-brand-800 text-white px-4 py-2.5 rounded-xl cursor-pointer">
                  <FileSpreadsheet className="w-4 h-4" />
                  <span>Upload Excel / CSV</span>
                  <input
                    type="file"
                    accept=".xlsx,.xls,.csv"
                    onChange={handleExcelUpload}
                    className="hidden"
                  />
                </label>
              </div>
            </div>

            <form
              onSubmit={addSingleBrand}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4"
            >
              <h3 className="text-sm font-extrabold text-slate-900">Add Single Medicine Brand</h3>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <input
                  type="text"
                  required
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="Brand Name (e.g. Dolo 650) *"
                  className="px-3 py-2 rounded-xl border border-slate-300"
                />
                <input
                  type="text"
                  value={medicineName}
                  onChange={(e) => setMedicineName(e.target.value)}
                  placeholder="Pack / Full Name"
                  className="px-3 py-2 rounded-xl border border-slate-300"
                />
                <input
                  type="text"
                  value={genericSalt}
                  onChange={(e) => setGenericSalt(e.target.value)}
                  placeholder="Generic Salt"
                  className="px-3 py-2 rounded-xl border border-slate-300"
                />
                <input
                  type="text"
                  value={manufacturer}
                  onChange={(e) => setManufacturer(e.target.value)}
                  placeholder="Manufacturer"
                  className="px-3 py-2 rounded-xl border border-slate-300"
                />
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  placeholder="Category"
                  className="px-3 py-2 rounded-xl border border-slate-300"
                />
                <input
                  type="number"
                  step="0.01"
                  value={ptr}
                  onChange={(e) => setPtr(e.target.value)}
                  placeholder="PTR (₹)"
                  className="px-3 py-2 rounded-xl border border-slate-300"
                />
                <input
                  type="number"
                  step="0.01"
                  value={ptc}
                  onChange={(e) => setPtc(e.target.value)}
                  placeholder="PTC / MRP (₹)"
                  className="px-3 py-2 rounded-xl border border-slate-300"
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex items-center justify-center gap-1 bg-brand-700 hover:bg-brand-800 text-white font-bold px-4 py-2 rounded-xl cursor-pointer"
                >
                  <Plus className="w-4 h-4" />
                  <span>Add Brand</span>
                </button>
              </div>
            </form>

            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 uppercase border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3">Medicine</th>
                    <th className="px-4 py-3">Salt</th>
                    <th className="px-4 py-3">Mfr</th>
                    <th className="px-4 py-3">PTR</th>
                    <th className="px-4 py-3">PTC</th>
                    <th className="px-4 py-3">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {store.brands.map((b) => (
                    <tr key={b.id}>
                      <td className="px-4 py-2.5 font-bold text-slate-900">{b.medicineName}</td>
                      <td className="px-4 py-2.5 text-slate-600">{b.genericSalt}</td>
                      <td className="px-4 py-2.5 text-slate-600">{b.manufacturer}</td>
                      <td className="px-4 py-2.5">₹{b.ptr.toFixed(2)}</td>
                      <td className="px-4 py-2.5 font-bold">₹{b.ptc.toFixed(2)}</td>
                      <td className="px-4 py-2.5">
                        <button
                          type="button"
                          onClick={() => deleteBrand(b.id)}
                          aria-label={`Delete ${b.medicineName}`}
                          className="text-rose-600 hover:text-rose-800 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* 3-Month Weekly Stock & FSDA Inspection Archive Log */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    3-Month Weekly Stock Inspection Archive
                  </h3>
                  <p className="text-xs text-slate-500">
                    Dated history of bulk stock syncs &amp; snapshots for UP FSDA Drug Inspector verification.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={downloadCurrentStockCsv}
                  className="inline-flex items-center gap-1.5 text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-2 rounded-xl cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Backup Snapshot</span>
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600 uppercase border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-2.5">Sync Date</th>
                      <th className="px-4 py-2.5">Uploaded File</th>
                      <th className="px-4 py-2.5">Total Active SKUs</th>
                      <th className="px-4 py-2.5">Summary</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {(store.stockHistory && store.stockHistory.length > 0
                      ? store.stockHistory
                      : [
                          {
                            id: "latest",
                            fileName: store.latestStock.fileName,
                            updatedAt: store.latestStock.updatedAt,
                            totalItems: store.latestStock.totalItems || store.brands.length,
                            summaryNote: "Current active weekly stock snapshot",
                          },
                        ]
                    ).map((entry) => (
                      <tr key={entry.id}>
                        <td className="px-4 py-2.5 font-mono font-bold text-slate-900">
                          {entry.updatedAt}
                        </td>
                        <td className="px-4 py-2.5 text-slate-700">{entry.fileName}</td>
                        <td className="px-4 py-2.5 font-bold text-emerald-700">
                          {entry.totalItems} SKUs
                        </td>
                        <td className="px-4 py-2.5 text-slate-500">
                          {entry.summaryNote || "Weekly Excel/CSV sync"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: NEW BRAND ARRIVALS (AUTO-SEO) */}
        {tab === "arrivals" && (
          <div className="space-y-6">
            <form
              onSubmit={addNewArrival}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4"
            >
              <h2 className="text-base font-extrabold text-slate-900">
                Add New Brand Arrival (Auto-Creates /brands/[slug] SEO Page &amp; Sitemap Entry)
              </h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
                <input
                  type="text"
                  required
                  value={naBrand}
                  onChange={(e) => setNaBrand(e.target.value)}
                  placeholder="Brand (e.g. Shelcal 500) *"
                  className="px-3 py-2 rounded-xl border border-slate-300"
                />
                <input
                  type="text"
                  value={naProduct}
                  onChange={(e) => setNaProduct(e.target.value)}
                  placeholder="Full Product Title"
                  className="px-3 py-2 rounded-xl border border-slate-300"
                />
                <input
                  type="text"
                  value={naSalt}
                  onChange={(e) => setNaSalt(e.target.value)}
                  placeholder="Generic Salt"
                  className="px-3 py-2 rounded-xl border border-slate-300"
                />
                <input
                  type="text"
                  value={naMfr}
                  onChange={(e) => setNaMfr(e.target.value)}
                  placeholder="Manufacturer"
                  className="px-3 py-2 rounded-xl border border-slate-300"
                />
                <button
                  type="submit"
                  disabled={busy}
                  className="bg-brand-700 hover:bg-brand-800 text-white font-bold px-4 py-2 rounded-xl cursor-pointer"
                >
                  Publish Auto-SEO Page
                </button>
              </div>
            </form>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {store.newArrivals.map((n) => (
                <div
                  key={n.id}
                  className="bg-white rounded-2xl border border-slate-200 p-4 flex items-start justify-between gap-3"
                >
                  <div className="text-xs space-y-1">
                    <div className="font-bold text-slate-900 text-sm">{n.productName}</div>
                    <div className="text-slate-500">{n.genericSalt}</div>
                    <Link
                      href={basePath ? `${basePath}/brands/${n.slug}` : `/brands/${n.slug}`}
                      className="inline-block font-mono text-brand-700 underline mt-1"
                    >
                      /brands/{n.slug}
                    </Link>
                  </div>
                  <button
                    type="button"
                    onClick={() => deleteArrival(n.id)}
                    aria-label={`Remove ${n.productName}`}
                    className="text-rose-600 hover:text-rose-800 cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: HOSPITAL DOCTORS (PUBLIC VS PRIVATE) */}
        {tab === "doctors" && (
          <div className="space-y-6">
            <form
              onSubmit={addDoctor}
              className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-extrabold text-slate-900">
                  Hospital Doctors Directory
                </h2>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold bg-amber-50 border border-amber-200 text-amber-900 px-3 py-1 rounded-full">
                  <Lock className="w-3.5 h-3.5" />
                  Home Address, Mobile &amp; Emergency Contact Stay Hidden From Public
                </span>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
                <input
                  type="text"
                  required
                  value={docName}
                  onChange={(e) => setDocName(e.target.value)}
                  placeholder="Doctor Name (Public) *"
                  className="px-3 py-2 rounded-xl border border-slate-300"
                />
                <input
                  type="text"
                  required
                  value={docDegree}
                  onChange={(e) => setDocDegree(e.target.value)}
                  placeholder="Degree (Public) *"
                  className="px-3 py-2 rounded-xl border border-slate-300"
                />
                <input
                  type="text"
                  value={docDept}
                  onChange={(e) => setDocDept(e.target.value)}
                  placeholder="Department (Public)"
                  className="px-3 py-2 rounded-xl border border-slate-300"
                />
                <input
                  type="text"
                  value={docTiming}
                  onChange={(e) => setDocTiming(e.target.value)}
                  placeholder="OPD Timing (Public)"
                  className="px-3 py-2 rounded-xl border border-slate-300"
                />
                <input
                  type="text"
                  value={docFees}
                  onChange={(e) => setDocFees(e.target.value)}
                  placeholder="OPD Fees (Public)"
                  className="px-3 py-2 rounded-xl border border-slate-300"
                />
                <input
                  type="text"
                  value={docAddress}
                  onChange={(e) => setDocAddress(e.target.value)}
                  placeholder="Home Address (ADMIN ONLY)"
                  className="px-3 py-2 rounded-xl border border-amber-300 bg-amber-50/40"
                />
                <input
                  type="text"
                  value={docMobile}
                  onChange={(e) => setDocMobile(e.target.value)}
                  placeholder="Personal Mobile (ADMIN ONLY)"
                  className="px-3 py-2 rounded-xl border border-amber-300 bg-amber-50/40"
                />
                <input
                  type="text"
                  value={docEmergency}
                  onChange={(e) => setDocEmergency(e.target.value)}
                  placeholder="Emergency No. (ADMIN ONLY)"
                  className="px-3 py-2 rounded-xl border border-amber-300 bg-amber-50/40"
                />
              </div>

              <button
                type="submit"
                disabled={busy}
                className="bg-brand-700 hover:bg-brand-800 text-white font-bold px-5 py-2.5 rounded-xl text-xs cursor-pointer"
              >
                Add Doctor Record
              </button>
            </form>

            <div className="grid sm:grid-cols-2 gap-4">
              {store.doctors.map((d) => (
                <div
                  key={d.id}
                  className="bg-white rounded-2xl border border-slate-200 p-5 space-y-2 text-xs"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="font-bold text-sm text-slate-900">{d.name}</div>
                      <div className="text-brand-700 font-semibold">{d.degree} &bull; {d.department}</div>
                      <div className="text-slate-600 mt-1">Public OPD: {d.opdTiming} &bull; {d.fees}</div>
                    </div>
                    <button
                      type="button"
                      onClick={() => deleteDoctor(d.id)}
                      aria-label={`Remove ${d.name}`}
                      className="text-rose-600 hover:text-rose-800 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="bg-amber-50 border border-amber-200 rounded-xl p-2.5 text-[11px] text-amber-950 space-y-0.5">
                    <div className="font-bold flex items-center gap-1">
                      <Lock className="w-3 h-3" /> Private Admin-Only Fields:
                    </div>
                    <div>Mobile: {d.contactNumber}</div>
                    <div>Emergency: {d.emergencyContact}</div>
                    <div>Home: {d.homeAddress}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 5: INQUIRIES */}
        {tab === "inquiries" && (
          <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
            <h2 className="text-base font-extrabold text-slate-900">
              Customer Inquiries ({store.inquiries.length})
            </h2>
            {store.inquiries.length === 0 ? (
              <p className="text-xs text-slate-500">
                No inquiries yet. Visitors can submit messages directly from your storefront contact box.
              </p>
            ) : (
              <div className="divide-y divide-slate-100">
                {store.inquiries.map((inq) => (
                  <div key={inq.id} className="py-3 text-xs space-y-1">
                    <div className="font-bold text-slate-900">
                      {inq.visitorName} &bull; {inq.visitorPhone}
                    </div>
                    {inq.visitorEmail && <div className="text-slate-500">{inq.visitorEmail}</div>}
                    <div className="text-slate-700">{inq.message}</div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4A: DOCTOR PORTFOLIO BUILDER */}
        {tab === "portfolio" && (
          <StoreDoctorPortfolioTab
            store={store}
            setStore={setStore}
            basePath={basePath}
            flash={flash}
            setError={setError}
          />
        )}

        {/* TAB 4B: OPTIONAL E-COMMERCE & ONLINE ORDERS */}
        {tab === "shop" && (
          <StoreEcommerceAdminTab
            store={store}
            setStore={setStore}
            orders={orders}
            setOrders={setOrders}
            orderEngine={orderEngine}
            basePath={basePath}
            flash={flash}
            setError={setError}
          />
        )}

        {/* TAB 6: PAYMENTS HISTORY */}
        {tab === "payments" && (
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-extrabold text-slate-900">
                  Subscription &amp; Service Payments History ({initialPayments.length})
                </h2>
                <p className="text-xs text-slate-500">
                  Complete billing history for Starting Setup, 1st Year Server, Annual Renewals, and SEO services.
                  {store.referral && (
                    <span className="ml-2 font-semibold text-brand-700">
                      &bull; Marketing Reference: {store.referral.marketingMemberName} ({store.referral.referralCode})
                    </span>
                  )}
                </p>
              </div>
              <div className="text-xs font-extrabold bg-emerald-50 text-emerald-800 border border-emerald-200 px-3 py-1.5 rounded-xl">
                Total Paid: ₹
                {initialPayments
                  .filter((p) => p.status === "PAID")
                  .reduce((acc, p) => acc + p.amount, 0)
                  .toLocaleString("en-IN")}
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-600 uppercase border-b border-slate-200">
                  <tr>
                    <th className="px-4 py-3">Date &amp; Validity</th>
                    <th className="px-4 py-3">Service &amp; Plan</th>
                    <th className="px-4 py-3">Payment Mode / Ref</th>
                    <th className="px-4 py-3">Amount</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {initialPayments.length === 0 ? (
                    <tr>
                      <td colSpan={5} className="px-4 py-8 text-center text-slate-500">
                        No payment entries recorded yet. Contact upmeds.in admin to add your invoice.
                      </td>
                    </tr>
                  ) : (
                    initialPayments.map((p) => (
                      <tr key={p.id}>
                        <td className="px-4 py-3">
                          <div className="font-mono font-bold text-slate-900">{p.paymentDate}</div>
                          <div className="text-[11px] text-slate-500">Valid till {p.validUntil}</div>
                        </td>
                        <td className="px-4 py-3">
                          <div className="font-bold text-slate-900">{p.serviceLabel}</div>
                          {p.notes && <div className="text-[11px] text-slate-500">{p.notes}</div>}
                        </td>
                        <td className="px-4 py-3 text-slate-600">
                          {p.paymentMode} {p.transactionRef ? `• ${p.transactionRef}` : ""}
                        </td>
                        <td className="px-4 py-3 font-extrabold text-emerald-700">
                          ₹{p.amount.toLocaleString("en-IN")}
                        </td>
                        <td className="px-4 py-3">
                          <span
                            className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                              p.status === "PAID"
                                ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                                : p.status === "PENDING"
                                  ? "bg-amber-50 text-amber-800 border border-amber-200"
                                  : "bg-rose-50 text-rose-700 border border-rose-200"
                            }`}
                          >
                            {p.status}
                          </span>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            {/* 3-Month Weekly Stock & FSDA Inspection Archive Log */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="p-4 border-b border-slate-200 flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-extrabold text-slate-900">
                    3-Month Weekly Stock Inspection Archive
                  </h3>
                  <p className="text-xs text-slate-500">
                    Dated history of bulk stock syncs &amp; snapshots for UP FSDA Drug Inspector verification.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={downloadCurrentStockCsv}
                  className="inline-flex items-center gap-1.5 text-xs font-bold bg-slate-900 hover:bg-slate-800 text-white px-3.5 py-2 rounded-xl cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Download Backup Snapshot</span>
                </button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-slate-50 text-slate-600 uppercase border-b border-slate-200">
                    <tr>
                      <th className="px-4 py-2.5">Sync Date</th>
                      <th className="px-4 py-2.5">Uploaded File</th>
                      <th className="px-4 py-2.5">Total Active SKUs</th>
                      <th className="px-4 py-2.5">Summary</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {(store.stockHistory && store.stockHistory.length > 0
                      ? store.stockHistory
                      : [
                          {
                            id: "latest",
                            fileName: store.latestStock.fileName,
                            updatedAt: store.latestStock.updatedAt,
                            totalItems: store.latestStock.totalItems || store.brands.length,
                            summaryNote: "Current active weekly stock snapshot",
                          },
                        ]
                    ).map((entry) => (
                      <tr key={entry.id}>
                        <td className="px-4 py-2.5 font-mono font-bold text-slate-900">
                          {entry.updatedAt}
                        </td>
                        <td className="px-4 py-2.5 text-slate-700">{entry.fileName}</td>
                        <td className="px-4 py-2.5 font-bold text-emerald-700">
                          {entry.totalItems} SKUs
                        </td>
                        <td className="px-4 py-2.5 text-slate-500">
                          {entry.summaryNote || "Weekly Excel/CSV sync"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
