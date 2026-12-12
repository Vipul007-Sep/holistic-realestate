import type { Metadata } from "next";
import Link from "next/link";
import { requireStaff } from "@/lib/admin/auth";
import { signOut } from "../actions";
import { Button } from "@/components/ui";

export const dynamic = "force-dynamic"; // private pages are never pre-built or cached
export const metadata: Metadata = { title: { default: "Admin", template: "%s | Admin" }, robots: { index: false, follow: false } };

export default async function PanelLayout({ children }: LayoutProps<"/admin">) {
  const { profile } = await requireStaff();
  return (
    <div className="min-h-screen bg-ivory">
      <header className="bg-emerald text-ivory">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 text-sm">
          <Link href="/admin" className="font-display text-lg">Holistic · Admin</Link>
          <nav className="flex gap-4" aria-label="Admin">
            <Link href="/admin/leads">Leads</Link>
            <Link href="/admin/follow-ups">Follow-ups</Link>
            <Link href="/admin/projects">Projects</Link>
            <Link href="/admin/developers">Developers</Link>
          </nav>
          <span className="ml-auto opacity-80">{profile.full_name || "Staff"} · {profile.role}</span>
          <form action={signOut}><Button type="submit" variant="outlineLight" size="sm">Sign out</Button></form>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-4 py-8">{children}</main>
    </div>
  );
}
