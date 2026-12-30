import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MapPin, CheckCircle2, ArrowRight, Building2 } from "lucide-react";
import { siteConfig, getWhatsAppUrl } from "@/config/site";
import { getCityBySlug, upCities } from "@/data/cities";
import { PricingSection } from "@/components/PricingSection";
import { ContactForm } from "@/components/ContactForm";

export async function generateStaticParams() {
  return upCities.map((c) => ({ city: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city) {
    return { title: "City Not Found" };
  }
  return {
    title: city.metaTitle,
    description: city.metaDescription,
    alternates: {
      canonical: `/cities/${city.slug}`,
    },
    openGraph: {
      title: city.metaTitle,
      description: city.metaDescription,
      url: `${siteConfig.siteUrl}/cities/${city.slug}`,
    },
  };
}

export default async function CitySeoPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: citySlug } = await params;
  const city = getCityBySlug(citySlug);
  if (!city) {
    notFound();
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: siteConfig.siteUrl },
          {
            "@type": "ListItem",
            position: 2,
            name: `${city.name} Medical Store Websites`,
            item: `${siteConfig.siteUrl}/cities/${city.slug}`,
          },
        ],
      },
      {
        "@type": "LocalBusiness",
        name: `upmeds.in — ${city.name} Pharmacy & Hospital Websites`,
        url: `${siteConfig.siteUrl}/cities/${city.slug}`,
        areaServed: `${city.name}, ${city.state}`,
        telephone: siteConfig.supportPhone,
        email: siteConfig.contactEmail,
      },
    ],
  };

  const otherCities = upCities.filter((c) => c.slug !== city.slug).slice(0, 12);

  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="hero-pattern bg-white border-b border-slate-200 py-14 sm:py-18">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
          <nav className="text-xs font-semibold text-slate-500 flex items-center gap-2" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-brand-700">Home</Link>
            <span>/</span>
            <span className="text-slatebrand">{city.name}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-800 bg-brand-50 border border-brand-100 px-3 py-1 rounded-full">
              <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
              {city.name} ({city.nameHi}) &bull; {city.state}
            </span>
            {city.isMetro && (
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-white bg-slatebrand px-3 py-1 rounded-full">
                <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                Metro Tier-1 Pricing &amp; SEO
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl font-extrabold text-slatebrand leading-tight max-w-4xl">
            {city.isUpCity
              ? `UP FSDA Compliant Medical Store & Hospital Pharmacy Websites in ${city.name}`
              : `Medical Store, Wholesale & Hospital Pharmacy Websites in ${city.name} (${city.state})`}
          </h1>

          <p className="text-slate-600 max-w-3xl text-base leading-relaxed">
            {city.hospitalFocus} Launch your unique{" "}
            <span className="font-semibold text-brand-700">storename.upmeds.in</span> portal in 24 hours—complete with Drug License, Registered Pharmacist photo, Weekly Stock upload, PTR/PTC table, Doctors Directory, and Counter QR Code.
          </p>

          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 space-y-3">
            <h2 className="font-bold text-slatebrand text-base">
              Key Pharmacy &amp; Hospital Corridors Served in {city.name}
            </h2>
            <div className="flex flex-wrap gap-2">
              {city.hubs.map((hub) => (
                <span
                  key={hub}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold bg-white border border-slate-200 px-3 py-1.5 rounded-xl text-slate-700"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 text-brand-700" aria-hidden="true" />
                  {hub}
                </span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={getWhatsAppUrl(`Hi, I am from ${city.name} (${city.state}) and want a demo of upmeds.in website`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-3 rounded-xl text-sm shadow transition"
            >
              <span>Get {city.name} Demo on WhatsApp</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <Link
              href="/register"
              className="inline-flex items-center gap-2 bg-brand-700 hover:bg-brand-800 text-white font-bold px-6 py-3 rounded-xl text-sm transition"
            >
              Register {city.name} Subdomain
            </Link>
          </div>
        </div>
      </section>

      <PricingSection defaultRegion={city.isMetro ? "metro" : "standard"} />

      <section className="py-10 bg-white border-t border-slate-200">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <h2 className="text-sm font-extrabold text-slatebrand uppercase tracking-wider">
            Explore Other Cities &amp; State Capitals
          </h2>
          <div className="flex flex-wrap gap-2">
            {otherCities.map((other) => (
              <Link
                key={other.slug}
                href={`/cities/${other.slug}`}
                className="text-xs font-semibold bg-slate-50 hover:bg-brand-50 hover:text-brand-700 border border-slate-200 px-3 py-1.5 rounded-xl transition"
              >
                {other.name} ({other.state})
              </Link>
            ))}
          </div>
        </div>
      </section>

      <ContactForm />
    </main>
  );
}
