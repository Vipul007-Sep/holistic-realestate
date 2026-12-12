import type { Metadata } from "next";
import { signIn } from "../actions";
import { Button, Container } from "@/components/ui";
import { supabaseConfigured } from "@/lib/supabase/config";

export const metadata: Metadata = { title: "Staff sign in", robots: { index: false, follow: false } };

const messages: Record<string, string> = {
  invalid: "Email or password is not correct.",
  "no-access": "This account is not set up as staff. Ask the owner.",
  "not-configured": "The database is not connected yet. See supabase/README.md.",
};

export default async function Login({ searchParams }: PageProps<"/admin/login">) {
  const sp = await searchParams;
  const err = typeof sp.error === "string" ? messages[sp.error] : undefined;
  return (
    <main><Container className="grid min-h-screen place-items-center py-16">
      <form action={signIn} className="w-full max-w-sm rounded-[var(--radius-card)] bg-paper p-8 shadow-sm ring-1 ring-line">
        <h1 className="text-3xl">Staff sign in</h1>
        <p className="mt-2 text-sm text-muted">Private area for the Holistic Realestate team.</p>
        {!supabaseConfigured && <p role="alert" className="mt-4 rounded-lg bg-ivory-2 p-3 text-sm">{messages["not-configured"]} Check that the file <code>.env.local</code> exists next to <code>package.json</code>, then stop and restart <code>npm run dev</code>.</p>}
        {err && supabaseConfigured && <p role="alert" className="mt-4 rounded-lg bg-ivory-2 p-3 text-sm">{err}</p>}
        <label className="mt-6 block text-sm font-semibold" htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required autoComplete="username" className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2.5" />
        <label className="mt-4 block text-sm font-semibold" htmlFor="password">Password</label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className="mt-1 w-full rounded-lg border border-line bg-white px-3 py-2.5" />
        <Button type="submit" className="mt-6 w-full">Sign in</Button>
      </form>
    </Container></main>
  );
}
