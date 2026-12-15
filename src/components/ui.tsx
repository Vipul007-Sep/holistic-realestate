import Image from "next/image";
import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-12 ${className}`}>{children}</div>;
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <span
      className={`text-[11.5px] font-semibold uppercase tracking-[0.2em] ${light ? "text-gold" : "text-gold-ink"}`}
    >
      {children}
    </span>
  );
}

const variants = {
  primary: "bg-emerald text-ivory border-emerald hover:bg-emerald-deep",
  gold: "bg-gold text-charcoal border-gold hover:bg-[#f0dbb8]",
  outline: "bg-transparent text-charcoal border-charcoal hover:bg-charcoal hover:text-ivory",
  outlineLight: "bg-transparent text-ivory border-ivory/50 hover:bg-ivory hover:text-emerald-deep",
} as const;

type ButtonProps = {
  variant?: keyof typeof variants;
  size?: "md" | "sm";
  children: ReactNode;
  className?: string;
};

const base =
  "inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold tracking-wide transition-colors duration-200";

/** A link that looks like a button. Use for navigation. */
export function ButtonLink({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps & Omit<ComponentProps<typeof Link>, "className">) {
  return (
    <Link className={`${base} ${variants[variant]} ${size === "sm" ? "px-4 py-2.5 text-[13px]" : ""} ${className}`} {...props}>
      {children}
    </Link>
  );
}

/** A real button. Use for form submits and actions. */
export function Button({
  variant = "primary",
  size = "md",
  className = "",
  children,
  ...props
}: ButtonProps & Omit<ComponentProps<"button">, "className">) {
  return (
    <button
      className={`${base} cursor-pointer ${variants[variant]} ${size === "sm" ? "px-4 py-2.5 text-[13px]" : ""} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
}

/**
 * Arch-shaped image frame, the signature shape of the brand.
 * Always give real `alt` text. Without a `src` it shows a quiet emerald placeholder.
 * Set `priority` only for the first image on a page (the hero) so it loads first.
 */
export function ArchFrame({
  src,
  alt,
  shape = "arch",
  priority = false,
  className = "",
  sizes = "(min-width: 1024px) 40vw, 90vw",
}: {
  src?: string;
  alt: string;
  shape?: "arch" | "leaf-left" | "leaf-right" | "soft";
  priority?: boolean;
  className?: string;
  sizes?: string;
}) {
  const radius = {
    arch: "rounded-[999px_999px_18px_18px]",
    "leaf-left": "rounded-[22px_22px_22px_220px]",
    "leaf-right": "rounded-[220px_22px_22px_22px]",
    soft: "rounded-[22px]",
  }[shape];
  return (
    <div className={`relative aspect-[3/4] overflow-hidden bg-emerald-soft ${radius} ${className}`}>
      {src ? (
        <Image src={src} alt={alt} unoptimized={src.startsWith("http") || src.startsWith("/projects/")} fill sizes={sizes} priority={priority} className="object-cover" />
      ) : (
        <div role="img" aria-label={alt} className="grid h-full w-full place-items-center text-xs uppercase tracking-[0.2em] text-ivory/90">
          Image placeholder
        </div>
      )}
    </div>
  );
}
