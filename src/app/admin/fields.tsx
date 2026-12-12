import type { ReactNode } from "react";

const input = "mt-1 w-full rounded-lg border border-line bg-white px-3 py-2.5 text-sm";

export function Field({ label, name, defaultValue, hint, type = "text", required, textarea }: {
  label: string; name: string; defaultValue?: string | number | null; hint?: string; type?: string; required?: boolean; textarea?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-semibold">{label}</label>
      {textarea
        ? <textarea id={name} name={name} defaultValue={defaultValue ?? ""} required={required} rows={5} className={input} />
        : <input id={name} name={name} type={type} defaultValue={defaultValue ?? ""} required={required} className={input} />}
      {hint && <p className="mt-1 text-xs text-muted">{hint}</p>}
    </div>
  );
}
export function Select({ label, name, value, options }: { label: string; name: string; value?: string; options: [string, string][] }) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-semibold">{label}</label>
      <select id={name} name={name} defaultValue={value} className={input}>
        {options.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </select>
    </div>
  );
}
export function Check({ label, name, checked, hint }: { label: string; name: string; checked?: boolean; hint?: string }) {
  return (
    <label className="flex items-start gap-3 text-sm">
      <input type="checkbox" name={name} defaultChecked={checked} className="mt-1 size-4" />
      <span><span className="font-semibold">{label}</span>{hint && <span className="block text-xs text-muted">{hint}</span>}</span>
    </label>
  );
}
export function Notice({ error, saved }: { error?: string | string[]; saved?: string | string[] }) {
  if (typeof error === "string") return <p role="alert" className="mb-4 rounded-lg bg-red-100 p-3 text-sm text-red-900">{error}</p>;
  if (saved) return <p role="status" className="mb-4 rounded-lg bg-emerald/10 p-3 text-sm text-emerald-deep">Saved.</p>;
  return null;
}
export const Card = ({ children }: { children: ReactNode }) => <div className="rounded-[var(--radius-card)] bg-paper p-6 ring-1 ring-line">{children}</div>;
