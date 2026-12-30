import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { getAuthSession } from "@/lib/rbacAuth";
import { UnifiedLoginForm } from "@/components/auth/UnifiedLoginForm";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Login — Store Admin & Super Admin",
  robots: { index: false, follow: false },
};

export default async function LoginPage() {
  const session = await getAuthSession();
  if (session?.role === "SUPER_ADMIN") {
    redirect("/super-admin");
  }
  if (session?.role === "STORE_ADMIN" && session.subdomain) {
    redirect(`/sites/${session.subdomain}/admin`);
  }

  return (
    <main className="py-14 sm:py-20 px-4 bg-slate-50">
      <UnifiedLoginForm scope="all" />
    </main>
  );
}
