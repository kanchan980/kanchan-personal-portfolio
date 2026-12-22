import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/utils/cn";

type Variant = "primary" | "glass" | "ghost";

interface CommonProps {
  label: string;
  icon?: ReactNode;
  variant?: Variant;
  className?: string;
}

type AnchorProps = CommonProps & Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className"> & { href: string };
type NativeProps = CommonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className"> & { href?: undefined };

const base =
  "group relative inline-flex min-h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 font-display text-[0.9rem] font-semibold transition-[border-color,color,box-shadow] duration-300";

const variants: Record<Variant, string> = {
  primary: "bg-primary text-white shadow-[0_14px_44px_-14px_rgba(101,92,255,0.95)] hover:shadow-[0_16px_50px_-10px_rgba(0,212,255,0.75)]",
  glass: "glass text-white hover:border-white/30",
  ghost: "px-3 text-white/80 hover:text-white",
};

function Content({ label, icon, variant }: { label: string; icon?: ReactNode; variant: Variant }) {
  return (
    <>
      {variant === "primary" ? (
        <span
          aria-hidden
          className="absolute inset-0 bg-linear-to-r from-primary to-[#0093d9] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
      ) : null}
      {/* Label rolls upward on hover */}
      <span className="relative block overflow-hidden leading-6">
        <span className="block transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:-translate-y-full">
          {label}
        </span>
        <span
          aria-hidden
          className="absolute inset-0 block translate-y-full transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] group-hover:translate-y-0"
        >
          {label}
        </span>
      </span>
      {icon ? <span className="relative transition-transform duration-300 group-hover:rotate-[-8deg]">{icon}</span> : null}
    </>
  );
}

export function Button(props: AnchorProps | NativeProps) {
  if (props.href !== undefined) {
    const { label, icon, variant = "primary", className, ...rest } = props;
    return (
      <a {...rest} className={cn(base, variants[variant], className)}>
        <Content label={label} icon={icon} variant={variant} />
      </a>
    );
  }

  const { label, icon, variant = "primary", className, href: _href, ...rest } = props;
  return (
    <button type="button" {...rest} className={cn(base, variants[variant], className)}>
      <Content label={label} icon={icon} variant={variant} />
    </button>
  );
}
