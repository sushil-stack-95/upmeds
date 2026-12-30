import type { Metadata } from "next";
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
  Stethoscope,
} from "lucide-react";
import { siteConfig } from "@/config/site";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Doctor Portfolio Website — Degrees, Awards, Clinics & Gallery (upmeds.in)",
  description:
    "Launch your verified Doctor Portfolio Website on drname.upmeds.in or your custom domain. Showcase profile photo, multiple degrees, certifications, awards, hospital/clinic OPD timings & clinic contact, plus up to 10 clinic gallery photos with personal phone/address privacy protection.",
  alternates: {
    canonical: "/doctor-portfolio",
  },
};

export default function DoctorPortfolioLandingPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Doctor Portfolio Website Builder — upmeds.in",
    provider: { "@type": "Organization", name: "upmeds.in", url: siteConfig.siteUrl },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: "6000",
      description:
        "₹6,000 – ₹10,000 One-Time Setup + ₹1,500 1st Year Server/Subdomain; ₹3,500/yr renewal.",
    },
  };

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="bg-slatebrand text-white py-14 sm:py-18">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <nav className="text-xs font-semibold text-slate-400 flex items-center gap-2" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-white">Home</Link>
            <span>/</span>
            <span className="text-brand-500">Doctor Portfolio</span>
          </nav>

          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-100 bg-sky-900/80 border border-sky-700 px-3 py-1 rounded-full">
            <Stethoscope className="w-3.5 h-3.5" />
            Doctor Portfolio &amp; Clinic Showcase
          </span>

          <h1 className="text-3xl sm:text-4xl font-extrabold leading-tight max-w-4xl">
            Doctor Portfolio Website: Degrees, Awards, Hospital &amp; Clinic Timings + Gallery
          </h1>

          <p className="text-slate-300 max-w-3xl text-base leading-relaxed">
            Built for Physicians, Surgeons, Specialists &amp; Consultants across India. Get your dedicated{" "}
            <code>drname.upmeds.in</code> subdomain or custom domain with real file uploads for degrees,
            certifications, awards, clinic sitting schedules, and up to 10 clinic photos — while keeping
            your personal phone number, email &amp; permanent home address strictly private.
          </p>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href="/sites/drarvind"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-5 py-3 rounded-xl text-sm shadow transition"
            >
              <span>View Live Demo: drarvind.upmeds.in</span>
              <ExternalLink className="w-4 h-4" />
            </Link>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 bg-white text-slate-900 hover:bg-slate-100 font-bold px-5 py-3 rounded-xl text-sm shadow transition"
            >
              <span>Create Doctor Portfolio Now</span>
            </Link>
          </div>

          <div className="grid sm:grid-cols-3 gap-4 pt-3">
            <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-5">
              <div className="text-xs text-slate-400 font-semibold">One-Time Setup</div>
              <div className="text-2xl font-extrabold text-brand-500 mt-1">₹6,000 – ₹10,000</div>
              <div className="text-xs text-slate-300 mt-1">Profile Design + 1st Yr Server (₹1,500)</div>
            </div>
            <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-5">
              <div className="text-xs text-slate-400 font-semibold">Annual Renewal (2nd Yr+)</div>
              <div className="text-2xl font-extrabold text-white mt-1">₹3,500 / yr</div>
              <div className="text-xs text-slate-300 mt-1">Optional Doctor Local SEO: +₹1,000 / yr</div>
            </div>
            <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-5">
              <div className="text-xs text-slate-400 font-semibold">Privacy &amp; Media</div>
              <div className="text-2xl font-extrabold text-emerald-400 mt-1">Max 10 Photos</div>
              <div className="text-xs text-slate-300 mt-1">Multiple Degree / Certificate Uploads</div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-14 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              icon: GraduationCap,
              title: "Multiple Degrees & Uploads",
              desc: "Add MBBS, MD, MS, DM, MCh or Fellowship details with institution, passing year, and uploaded degree image or PDF.",
            },
            {
              icon: FileCheck2,
              title: "Verified Certifications",
              desc: "Showcase ACLS, BLS, specialty board fellowships, and medical council credentials with downloadable proof.",
            },
            {
              icon: Award,
              title: "Awards & Recognitions",
              desc: "Highlight medical honors, conferences, and community health awards with event photos.",
            },
            {
              icon: Building2,
              title: "Hospital & Clinic Timings",
              desc: "List every hospital and clinic where the doctor sits — OPD days, timing, consultation fee, and public clinic phone.",
            },
            {
              icon: Lock,
              title: "Personal Contact Protected",
              desc: "Doctor personal email, personal mobile number, and permanent home address remain Admin-private and hidden from public pages.",
            },
            {
              icon: ImageIcon,
              title: "Clinic Gallery (Max 10 Photos)",
              desc: "Upload up to 10 high-resolution clinic chamber, OT/diagnostics, and camp photographs directly from the admin panel.",
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-2xl border border-slate-200 bg-slate-50 p-6 space-y-2.5"
              >
                <div className="w-10 h-10 rounded-xl bg-sky-100 text-sky-800 flex items-center justify-center">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-bold text-slate-900 text-base flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{item.title}</span>
                </h2>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="py-12 bg-slate-50 border-t border-slate-200">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <ContactForm />
        </div>
      </section>
    </main>
  );
}
