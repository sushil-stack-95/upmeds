import type { Metadata } from "next";
import { RegisterSubdomainForm } from "@/components/auth/RegisterSubdomainForm";

export const metadata: Metadata = {
  title: "Register Your Medical Store or Hospital Subdomain",
  description:
    "Self-register your UP FSDA compliant storename.upmeds.in portal, select your theme, link a marketing referral code, and open your Store Admin panel.",
  alternates: {
    canonical: "/register",
  },
};

export default function RegisterSubdomainPage() {
  return (
    <main className="py-12 sm:py-16 px-4 bg-slate-50">
      <div className="max-w-5xl mx-auto">
        <RegisterSubdomainForm />
      </div>
    </main>
  );
}
