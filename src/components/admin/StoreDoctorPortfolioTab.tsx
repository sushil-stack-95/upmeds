"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Award,
  Building2,
  CheckCircle2,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  Image as ImageIcon,
  Lock,
  MapPin,
  Phone,
  Plus,
  Stethoscope,
  Trash2,
  Upload,
} from "lucide-react";
import type {
  DoctorGalleryPhoto,
  DoctorPortfolio,
  DoctorPracticeLocation,
  PortfolioCredentialItem,
  TenantStore,
} from "@/types/tenant";

const MAX_GALLERY_PHOTOS = 10;

const EMPTY_PORTFOLIO: DoctorPortfolio = {
  enabled: false,
  fullName: "",
  designation: "Consultant Physician",
  specialty: "General Medicine",
  registrationNo: "",
  experienceYears: "",
  photoUrl: "",
  bio: "",
  languages: "English, Hindi",
  specializations: [],
  personalEmail: "",
  personalPhone: "",
  permanentAddress: "",
  degrees: [],
  certifications: [],
  awards: [],
  practiceLocations: [],
  galleryPhotos: [],
};

export function StoreDoctorPortfolioTab({
  store,
  setStore,
  basePath,
  flash,
  setError,
}: {
  store: TenantStore;
  setStore: React.Dispatch<React.SetStateAction<TenantStore>>;
  basePath: string;
  flash: (msg: string) => void;
  setError: (msg: string) => void;
}) {
  const init: DoctorPortfolio = {
    ...EMPTY_PORTFOLIO,
    fullName: store.owner?.name || "",
    ...(store.doctorPortfolio || {}),
  };

  const [enabled, setEnabled] = useState(init.enabled);
  const [fullName, setFullName] = useState(init.fullName);
  const [designation, setDesignation] = useState(init.designation);
  const [specialty, setSpecialty] = useState(init.specialty);
  const [registrationNo, setRegistrationNo] = useState(init.registrationNo);
  const [experienceYears, setExperienceYears] = useState(init.experienceYears);
  const [photoUrl, setPhotoUrl] = useState(init.photoUrl);
  const [bio, setBio] = useState(init.bio);
  const [languages, setLanguages] = useState(init.languages);
  const [specializationsText, setSpecializationsText] = useState(
    (init.specializations || []).join(", ")
  );

  // Private personal contact (Admin / Owner ONLY)
  const [personalEmail, setPersonalEmail] = useState(init.personalEmail);
  const [personalPhone, setPersonalPhone] = useState(init.personalPhone);
  const [permanentAddress, setPermanentAddress] = useState(init.permanentAddress);

  const [degrees, setDegrees] = useState<PortfolioCredentialItem[]>(init.degrees || []);
  const [certifications, setCertifications] = useState<PortfolioCredentialItem[]>(
    init.certifications || []
  );
  const [awards, setAwards] = useState<PortfolioCredentialItem[]>(init.awards || []);
  const [practiceLocations, setPracticeLocations] = useState<DoctorPracticeLocation[]>(
    init.practiceLocations || []
  );
  const [galleryPhotos, setGalleryPhotos] = useState<DoctorGalleryPhoto[]>(
    init.galleryPhotos || []
  );

  // Draft inputs for adding Degrees / Certifications / Awards
  const [degTitle, setDegTitle] = useState("");
  const [degIssuer, setDegIssuer] = useState("");
  const [degYear, setDegYear] = useState("");
  const [degFileUrl, setDegFileUrl] = useState("");

  const [certTitle, setCertTitle] = useState("");
  const [certIssuer, setCertIssuer] = useState("");
  const [certYear, setCertYear] = useState("");
  const [certFileUrl, setCertFileUrl] = useState("");

  const [awdTitle, setAwdTitle] = useState("");
  const [awdIssuer, setAwdIssuer] = useState("");
  const [awdYear, setAwdYear] = useState("");
  const [awdDesc, setAwdDesc] = useState("");
  const [awdFileUrl, setAwdFileUrl] = useState("");

  // Draft inputs for Clinic / Hospital Locations
  const [locType, setLocType] = useState<"HOSPITAL" | "CLINIC">("CLINIC");
  const [locName, setLocName] = useState("");
  const [locRole, setLocRole] = useState("");
  const [locAddress, setLocAddress] = useState("");
  const [locCity, setLocCity] = useState(store.city || "");
  const [locTiming, setLocTiming] = useState("");
  const [locPhone, setLocPhone] = useState("");
  const [locFee, setLocFee] = useState("₹500");
  const [locMapUrl, setLocMapUrl] = useState("");

  // Draft inputs for Gallery (Max 10)
  const [galTitle, setGalTitle] = useState("");
  const [galCaption, setGalCaption] = useState("");
  const [galImgUrl, setGalImgUrl] = useState("");

  const [uploadingKey, setUploadingKey] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const portfolioHref = basePath ? `${basePath}/portfolio` : "/portfolio";

  async function uploadAsset(file: File, key: string, onSuccess: (url: string) => void) {
    setUploadingKey(key);
    setError("");
    try {
      const formData = new FormData();
      formData.append("file", file);
      const res = await fetch(`/api/tenants/${encodeURIComponent(store.subdomain)}/upload`, {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok || !data.url) {
        setError(data.error || "File upload failed.");
        return;
      }
      onSuccess(data.url);
      flash("File uploaded! Click 'Save Doctor Portfolio' below to publish changes.");
    } finally {
      setUploadingKey(null);
    }
  }

  async function savePortfolio(e: React.FormEvent) {
    e.preventDefault();
    if (galleryPhotos.length > MAX_GALLERY_PHOTOS) {
      setError(`Maximum ${MAX_GALLERY_PHOTOS} gallery photos allowed.`);
      return;
    }
    setSaving(true);
    setError("");
    try {
      const res = await fetch(`/api/tenants/${encodeURIComponent(store.subdomain)}/portfolio`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          enabled,
          fullName,
          designation,
          specialty,
          registrationNo,
          experienceYears,
          photoUrl,
          bio,
          languages,
          specializationsText,
          personalEmail,
          personalPhone,
          permanentAddress,
          degrees,
          certifications,
          awards,
          practiceLocations,
          galleryPhotos,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Could not save Doctor Portfolio.");
        return;
      }
      setStore(data.store);
      flash("Doctor Portfolio saved cleanly (Personal Email/Phone/Permanent Address kept private)!");
    } finally {
      setSaving(false);
    }
  }

  return (
    <form onSubmit={savePortfolio} className="space-y-6">
      {/* Top Bar */}
      <div className="bg-sky-50 border border-sky-200 rounded-2xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-xl bg-sky-700 text-white flex items-center justify-center shrink-0">
            <Stethoscope className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-base font-extrabold text-sky-950">
              Doctor Portfolio &amp; Clinic Profile Builder
            </h2>
            <p className="text-xs text-sky-800 mt-0.5">
              Manage profile photo, multiple degrees, certifications, awards, hospital/clinic timings &amp; gallery (max 10 photos).
            </p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <label className="flex items-center gap-2 text-xs font-bold bg-white border border-sky-200 px-3 py-2 rounded-xl cursor-pointer">
            <input
              type="checkbox"
              checked={enabled}
              onChange={(e) => setEnabled(e.target.checked)}
              className="w-4 h-4 accent-sky-700"
            />
            <span>Publish Portfolio Publicly</span>
          </label>
          {enabled && (
            <Link
              href={portfolioHref}
              target="_blank"
              className="inline-flex items-center gap-1.5 text-xs font-bold bg-sky-700 hover:bg-sky-800 text-white px-4 py-2 rounded-xl shadow-sm"
            >
              <span>View Public Portfolio</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>

      {/* 1. Basic Profile + Photo Upload */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-5">
        <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <Stethoscope className="w-4 h-4 text-sky-700" />
          <span>1. Doctor Profile &amp; Photo</span>
        </h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Full Name *</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Dr. Arvind Mishra"
              className="w-full px-3 py-2 rounded-xl border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Designation</label>
            <input
              type="text"
              value={designation}
              onChange={(e) => setDesignation(e.target.value)}
              placeholder="Senior Consultant Physician"
              className="w-full px-3 py-2 rounded-xl border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Primary Specialty</label>
            <input
              type="text"
              value={specialty}
              onChange={(e) => setSpecialty(e.target.value)}
              placeholder="Internal Medicine & Diabetology"
              className="w-full px-3 py-2 rounded-xl border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">NMC / State Council Reg No</label>
            <input
              type="text"
              value={registrationNo}
              onChange={(e) => setRegistrationNo(e.target.value)}
              placeholder="UPMC-44219"
              className="w-full px-3 py-2 rounded-xl border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Experience</label>
            <input
              type="text"
              value={experienceYears}
              onChange={(e) => setExperienceYears(e.target.value)}
              placeholder="14+ Years Experience"
              className="w-full px-3 py-2 rounded-xl border border-slate-300"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Languages</label>
            <input
              type="text"
              value={languages}
              onChange={(e) => setLanguages(e.target.value)}
              placeholder="English, Hindi"
              className="w-full px-3 py-2 rounded-xl border border-slate-300"
            />
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <label className="block font-bold text-slate-700 mb-1">
              Doctor Profile Photo (Upload JPG/PNG/WEBP or paste URL)
            </label>
            <div className="flex flex-wrap items-center gap-3">
              {photoUrl && (
                <img
                  src={photoUrl}
                  alt={fullName || "Doctor photo"}
                  className="w-14 h-14 rounded-xl object-cover border border-slate-300"
                />
              )}
              <input
                type="text"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                placeholder="Uploaded path or https://..."
                className="flex-1 min-w-[200px] px-3 py-2 rounded-xl border border-slate-300"
              />
              <label className="inline-flex items-center gap-1.5 bg-slate-900 hover:bg-slate-800 text-white font-bold px-3.5 py-2 rounded-xl cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>{uploadingKey === "portrait" ? "Uploading..." : "Upload Photo"}</span>
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) uploadAsset(f, "portrait", (u) => setPhotoUrl(u));
                    e.target.value = "";
                  }}
                />
              </label>
            </div>
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <label className="block font-bold text-slate-700 mb-1">
              Specializations / Treatments (Comma separated)
            </label>
            <input
              type="text"
              value={specializationsText}
              onChange={(e) => setSpecializationsText(e.target.value)}
              placeholder="Diabetes Care, Hypertension, Thyroid, Cardiac Screening"
              className="w-full px-3 py-2 rounded-xl border border-slate-300"
            />
          </div>
          <div className="sm:col-span-2 lg:col-span-3">
            <label className="block font-bold text-slate-700 mb-1">Doctor Bio &amp; Clinical Approach</label>
            <textarea
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Brief overview of doctor qualification, areas of care, and patient consultation experience..."
              className="w-full px-3 py-2 rounded-xl border border-slate-300"
            />
          </div>
        </div>
      </div>

      {/* 2. Private Personal Contact (Admin Only) */}
      <div className="bg-amber-50/60 rounded-2xl border border-amber-200 p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-extrabold text-amber-950 flex items-center gap-2">
            <Lock className="w-4 h-4 text-amber-700" />
            <span>2. Doctor Personal Contact &amp; Permanent Address (Admin / Owner Private Only)</span>
          </h3>
          <span className="text-[11px] font-bold bg-amber-100 text-amber-900 px-2.5 py-1 rounded-full">
            Hidden From Public — Patients See Clinic Contact Number
          </span>
        </div>
        <div className="grid sm:grid-cols-3 gap-3 text-xs">
          <div>
            <label className="block font-bold text-slate-700 mb-1">Personal Email (Private)</label>
            <input
              type="email"
              value={personalEmail}
              onChange={(e) => setPersonalEmail(e.target.value)}
              placeholder="doctor.personal@example.com"
              className="w-full px-3 py-2 rounded-xl border border-amber-300 bg-white"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Personal Phone Number (Private)</label>
            <input
              type="text"
              value={personalPhone}
              onChange={(e) => setPersonalPhone(e.target.value)}
              placeholder="+91 98XXXXXXXX"
              className="w-full px-3 py-2 rounded-xl border border-amber-300 bg-white"
            />
          </div>
          <div>
            <label className="block font-bold text-slate-700 mb-1">Permanent Home Address (Private)</label>
            <input
              type="text"
              value={permanentAddress}
              onChange={(e) => setPermanentAddress(e.target.value)}
              placeholder="House/Colony Permanent Address"
              className="w-full px-3 py-2 rounded-xl border border-amber-300 bg-white"
            />
          </div>
        </div>
      </div>

      {/* 3. Hospital & Clinic Practice Locations */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <Building2 className="w-4 h-4 text-sky-700" />
          <span>3. Hospital &amp; Clinic Sitting Schedule (Public OPD Locations &amp; Clinic Phone)</span>
        </h3>

        <div className="grid sm:grid-cols-2 gap-3">
          {practiceLocations.map((loc) => (
            <div
              key={loc.id}
              className="rounded-xl border border-slate-200 bg-slate-50 p-4 flex items-start justify-between gap-3 text-xs"
            >
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-sky-100 text-sky-800">
                  {loc.placeType}
                </span>
                <div className="font-extrabold text-slate-900 text-sm">{loc.name}</div>
                <div className="text-slate-600">{loc.departmentOrRole}</div>
                <div className="text-slate-600 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 shrink-0" />
                  <span>
                    {loc.address} {loc.city ? `• ${loc.city}` : ""}
                  </span>
                </div>
                <div className="font-semibold text-slate-800">
                  Timing: {loc.opdTiming} &bull; Fee: {loc.consultationFee}
                </div>
                <div className="font-mono font-bold text-emerald-700 flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5" />
                  <span>Clinic Phone: {loc.clinicContactNumber}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  setPracticeLocations((prev) => prev.filter((item) => item.id !== loc.id))
                }
                aria-label={`Remove ${loc.name}`}
                className="text-rose-600 hover:text-rose-800 cursor-pointer shrink-0"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2.5 text-xs bg-slate-50 border border-slate-200 rounded-xl p-3">
          <select
            value={locType}
            onChange={(e) => setLocType(e.target.value as "HOSPITAL" | "CLINIC")}
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
          >
            <option value="CLINIC">Clinic / Polyclinic</option>
            <option value="HOSPITAL">Hospital</option>
          </select>
          <input
            type="text"
            value={locName}
            onChange={(e) => setLocName(e.target.value)}
            placeholder="Hospital / Clinic Name"
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
          />
          <input
            type="text"
            value={locRole}
            onChange={(e) => setLocRole(e.target.value)}
            placeholder="Role / Department"
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
          />
          <input
            type="text"
            value={locTiming}
            onChange={(e) => setLocTiming(e.target.value)}
            placeholder="OPD Timing (e.g. 10 AM – 2 PM)"
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
          />
          <input
            type="text"
            value={locPhone}
            onChange={(e) => setLocPhone(e.target.value)}
            placeholder="Clinic Contact Number"
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
          />
          <input
            type="text"
            value={locFee}
            onChange={(e) => setLocFee(e.target.value)}
            placeholder="Consultation Fee (e.g. ₹500)"
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
          />
          <input
            type="text"
            value={locAddress}
            onChange={(e) => setLocAddress(e.target.value)}
            placeholder="Clinic / Hospital Address"
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
          />
          <div className="flex gap-2">
            <input
              type="text"
              value={locCity}
              onChange={(e) => setLocCity(e.target.value)}
              placeholder="City"
              className="flex-1 px-3 py-2 rounded-lg border border-slate-300 bg-white"
            />
            <button
              type="button"
              onClick={() => {
                if (!locName.trim()) return;
                setPracticeLocations((prev) => [
                  ...prev,
                  {
                    id: `loc_${Date.now()}`,
                    placeType: locType,
                    name: locName.trim(),
                    departmentOrRole: locRole.trim(),
                    address: locAddress.trim(),
                    city: locCity.trim(),
                    opdTiming: locTiming.trim(),
                    clinicContactNumber: locPhone.trim(),
                    consultationFee: locFee.trim() || "₹500",
                    googleMapUrl:
                      locMapUrl.trim() ||
                      `https://maps.google.com/?q=${encodeURIComponent(
                        `${locName} ${locAddress} ${locCity}`
                      )}`,
                  },
                ]);
                setLocName("");
                setLocRole("");
                setLocTiming("");
                setLocPhone("");
                setLocAddress("");
                setLocMapUrl("");
              }}
              className="px-3.5 py-2 rounded-lg bg-slate-900 text-white font-bold cursor-pointer shrink-0"
            >
              + Add
            </button>
          </div>
        </div>
      </div>

      {/* 4. Multiple Degrees Upload */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
          <GraduationCap className="w-4 h-4 text-sky-700" />
          <span>4. Multiple Degrees &amp; Academic Qualifications ({degrees.length})</span>
        </h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {degrees.map((d) => (
            <div
              key={d.id}
              className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 flex items-start justify-between gap-2 text-xs"
            >
              <div className="space-y-1">
                <div className="font-extrabold text-slate-900">{d.title}</div>
                <div className="text-slate-600">{d.issuer}</div>
                <div className="text-slate-500">Year: {d.year}</div>
                {d.fileUrl && (
                  <a
                    href={d.fileUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sky-700 font-bold underline"
                  >
                    <FileCheck2 className="w-3.5 h-3.5" />
                    <span>View Uploaded Degree</span>
                  </a>
                )}
              </div>
              <button
                type="button"
                onClick={() => setDegrees((prev) => prev.filter((item) => item.id !== d.id))}
                className="text-rose-600 hover:text-rose-800 cursor-pointer"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-2 text-xs bg-slate-50 border border-slate-200 rounded-xl p-3 items-center">
          <input
            type="text"
            value={degTitle}
            onChange={(e) => setDegTitle(e.target.value)}
            placeholder="Degree (e.g. MBBS, MD)"
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
          />
          <input
            type="text"
            value={degIssuer}
            onChange={(e) => setDegIssuer(e.target.value)}
            placeholder="University / College"
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
          />
          <input
            type="text"
            value={degYear}
            onChange={(e) => setDegYear(e.target.value)}
            placeholder="Passing Year"
            className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
          />
          <label className="inline-flex items-center justify-center gap-1.5 bg-white border border-slate-300 hover:bg-slate-100 font-bold px-3 py-2 rounded-lg cursor-pointer">
            <Upload className="w-3.5 h-3.5" />
            <span>
              {uploadingKey === "deg"
                ? "Uploading..."
                : degFileUrl
                  ? "File Attached"
                  : "Upload Degree"}
            </span>
            <input
              type="file"
              accept="image/*,application/pdf"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) uploadAsset(f, "deg", (u) => setDegFileUrl(u));
                e.target.value = "";
              }}
            />
          </label>
          <button
            type="button"
            onClick={() => {
              if (!degTitle.trim()) return;
              setDegrees((prev) => [
                ...prev,
                {
                  id: `deg_${Date.now()}`,
                  title: degTitle.trim(),
                  issuer: degIssuer.trim(),
                  year: degYear.trim(),
                  fileUrl: degFileUrl,
                },
              ]);
              setDegTitle("");
              setDegIssuer("");
              setDegYear("");
              setDegFileUrl("");
            }}
            className="inline-flex items-center justify-center gap-1 bg-slate-900 text-white font-bold px-3 py-2 rounded-lg cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add Degree</span>
          </button>
        </div>
      </div>

      {/* 5. Certifications & Awards */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Certifications */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <FileCheck2 className="w-4 h-4 text-emerald-700" />
            <span>5A. Certifications ({certifications.length})</span>
          </h3>
          <div className="space-y-2">
            {certifications.map((c) => (
              <div
                key={c.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex items-start justify-between gap-2 text-xs"
              >
                <div>
                  <div className="font-bold text-slate-900">{c.title}</div>
                  <div className="text-slate-600">
                    {c.issuer} {c.year ? `(${c.year})` : ""}
                  </div>
                  {c.fileUrl && (
                    <a
                      href={c.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-700 font-bold underline"
                    >
                      View Certificate
                    </a>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setCertifications((prev) => prev.filter((x) => x.id !== c.id))}
                  className="text-rose-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 gap-2 text-xs bg-slate-50 border border-slate-200 rounded-xl p-3">
            <input
              type="text"
              value={certTitle}
              onChange={(e) => setCertTitle(e.target.value)}
              placeholder="Certification Title"
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
            />
            <input
              type="text"
              value={certIssuer}
              onChange={(e) => setCertIssuer(e.target.value)}
              placeholder="Authority (e.g. AHA / NMC)"
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
            />
            <input
              type="text"
              value={certYear}
              onChange={(e) => setCertYear(e.target.value)}
              placeholder="Year"
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
            />
            <div className="flex gap-2">
              <label className="flex-1 inline-flex items-center justify-center gap-1 bg-white border border-slate-300 font-bold px-2 py-2 rounded-lg cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>{certFileUrl ? "Attached" : "Upload"}</span>
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) uploadAsset(f, "cert", (u) => setCertFileUrl(u));
                    e.target.value = "";
                  }}
                />
              </label>
              <button
                type="button"
                onClick={() => {
                  if (!certTitle.trim()) return;
                  setCertifications((prev) => [
                    ...prev,
                    {
                      id: `cert_${Date.now()}`,
                      title: certTitle.trim(),
                      issuer: certIssuer.trim(),
                      year: certYear.trim(),
                      fileUrl: certFileUrl,
                    },
                  ]);
                  setCertTitle("");
                  setCertIssuer("");
                  setCertYear("");
                  setCertFileUrl("");
                }}
                className="px-3 py-2 rounded-lg bg-slate-900 text-white font-bold cursor-pointer"
              >
                + Add
              </button>
            </div>
          </div>
        </div>

        {/* Awards */}
        <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-600" />
            <span>5B. Awards &amp; Recognitions ({awards.length})</span>
          </h3>
          <div className="space-y-2">
            {awards.map((a) => (
              <div
                key={a.id}
                className="rounded-xl border border-slate-200 bg-slate-50 p-3 flex items-start justify-between gap-2 text-xs"
              >
                <div>
                  <div className="font-bold text-slate-900">{a.title}</div>
                  <div className="text-slate-600">
                    {a.issuer} {a.year ? `(${a.year})` : ""}
                  </div>
                  {a.description && <div className="text-slate-500">{a.description}</div>}
                  {a.fileUrl && (
                    <a
                      href={a.fileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sky-700 font-bold underline"
                    >
                      View Award Proof
                    </a>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setAwards((prev) => prev.filter((x) => x.id !== a.id))}
                  className="text-rose-600 cursor-pointer"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
          <div className="grid sm:grid-cols-2 gap-2 text-xs bg-slate-50 border border-slate-200 rounded-xl p-3">
            <input
              type="text"
              value={awdTitle}
              onChange={(e) => setAwdTitle(e.target.value)}
              placeholder="Award Title"
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
            />
            <input
              type="text"
              value={awdIssuer}
              onChange={(e) => setAwdIssuer(e.target.value)}
              placeholder="Organization"
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
            />
            <input
              type="text"
              value={awdYear}
              onChange={(e) => setAwdYear(e.target.value)}
              placeholder="Year"
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
            />
            <input
              type="text"
              value={awdDesc}
              onChange={(e) => setAwdDesc(e.target.value)}
              placeholder="Short Note"
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
            />
            <div className="sm:col-span-2 flex gap-2">
              <label className="flex-1 inline-flex items-center justify-center gap-1 bg-white border border-slate-300 font-bold px-3 py-2 rounded-lg cursor-pointer">
                <Upload className="w-3.5 h-3.5" />
                <span>{awdFileUrl ? "Award Image Attached" : "Upload Award Image/PDF"}</span>
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) uploadAsset(f, "awd", (u) => setAwdFileUrl(u));
                    e.target.value = "";
                  }}
                />
              </label>
              <button
                type="button"
                onClick={() => {
                  if (!awdTitle.trim()) return;
                  setAwards((prev) => [
                    ...prev,
                    {
                      id: `awd_${Date.now()}`,
                      title: awdTitle.trim(),
                      issuer: awdIssuer.trim(),
                      year: awdYear.trim(),
                      description: awdDesc.trim(),
                      fileUrl: awdFileUrl,
                    },
                  ]);
                  setAwdTitle("");
                  setAwdIssuer("");
                  setAwdYear("");
                  setAwdDesc("");
                  setAwdFileUrl("");
                }}
                className="px-4 py-2 rounded-lg bg-slate-900 text-white font-bold cursor-pointer"
              >
                + Add Award
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 6. Gallery Upload (Strictly Max 10 Photos) */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-sky-700" />
            <span>6. Doctor &amp; Clinic Photo Gallery (Max {MAX_GALLERY_PHOTOS} Photos)</span>
          </h3>
          <span
            className={`text-xs font-extrabold px-3 py-1 rounded-full ${
              galleryPhotos.length >= MAX_GALLERY_PHOTOS
                ? "bg-amber-100 text-amber-900 border border-amber-300"
                : "bg-emerald-50 text-emerald-800 border border-emerald-200"
            }`}
          >
            {galleryPhotos.length} / {MAX_GALLERY_PHOTOS} Photos Used
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {galleryPhotos.map((g) => (
            <div
              key={g.id}
              className="rounded-xl border border-slate-200 overflow-hidden bg-slate-50 flex flex-col justify-between"
            >
              <img src={g.imageUrl} alt={g.title} className="w-full h-24 object-cover" />
              <div className="p-2 flex items-start justify-between gap-1 text-[11px]">
                <div className="min-w-0">
                  <div className="font-bold text-slate-900 truncate">{g.title}</div>
                  <div className="text-slate-500 truncate">{g.caption}</div>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setGalleryPhotos((prev) => prev.filter((item) => item.id !== g.id))
                  }
                  className="text-rose-600 cursor-pointer shrink-0"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {galleryPhotos.length < MAX_GALLERY_PHOTOS ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-2 text-xs bg-slate-50 border border-slate-200 rounded-xl p-3">
            <input
              type="text"
              value={galTitle}
              onChange={(e) => setGalTitle(e.target.value)}
              placeholder="Photo Title (e.g. Clinic OPD Room)"
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
            />
            <input
              type="text"
              value={galCaption}
              onChange={(e) => setGalCaption(e.target.value)}
              placeholder="Short Caption"
              className="px-3 py-2 rounded-lg border border-slate-300 bg-white"
            />
            <label className="inline-flex items-center justify-center gap-1.5 bg-white border border-slate-300 font-bold px-3 py-2 rounded-lg cursor-pointer">
              <Upload className="w-3.5 h-3.5" />
              <span>
                {uploadingKey === "gal"
                  ? "Uploading..."
                  : galImgUrl
                    ? "Photo Ready"
                    : "Upload Photo"}
              </span>
              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                className="hidden"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) uploadAsset(f, "gal", (u) => setGalImgUrl(u));
                  e.target.value = "";
                }}
              />
            </label>
            <button
              type="button"
              onClick={() => {
                if (!galTitle.trim() && !galImgUrl.trim()) return;
                if (galleryPhotos.length >= MAX_GALLERY_PHOTOS) return;
                setGalleryPhotos((prev) => [
                  ...prev,
                  {
                    id: `dgal_${Date.now()}`,
                    title: galTitle.trim() || `Clinic Photo ${prev.length + 1}`,
                    caption: galCaption.trim(),
                    imageUrl: galImgUrl.trim() || "/gallery/hospital-pharmacy.jpg",
                    uploadedAt: new Date().toISOString().slice(0, 10),
                  },
                ]);
                setGalTitle("");
                setGalCaption("");
                setGalImgUrl("");
              }}
              className="bg-slate-900 text-white font-bold px-3 py-2 rounded-lg cursor-pointer"
            >
              + Add to Gallery
            </button>
          </div>
        ) : (
          <div className="text-xs font-bold text-amber-800 bg-amber-50 border border-amber-200 rounded-xl p-3">
            Maximum 10 photos limit reached. Delete an existing photo to upload a new one.
          </div>
        )}
      </div>

      <button
        type="submit"
        disabled={saving}
        className="inline-flex items-center gap-2 bg-sky-700 hover:bg-sky-800 text-white font-extrabold px-6 py-3.5 rounded-xl text-sm shadow cursor-pointer disabled:opacity-60"
      >
        <CheckCircle2 className="w-4 h-4" />
        <span>{saving ? "Saving Doctor Portfolio..." : "Save Doctor Portfolio"}</span>
      </button>
    </form>
  );
}
