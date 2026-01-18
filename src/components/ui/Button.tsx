import { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "outline" | "pastel";

export function Button({
  children,
  variant = "primary",
  className = "",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; variant?: Variant }) {
  const base =
    "tap-scale inline-flex items-center justify-center rounded-xl px-4 py-2 font-semibold shadow-sm text-sm";

  const styles: Record<Variant, string> = {
    primary: "bg-slate-900 text-white hover:bg-slate-800 border border-slate-900",
    outline: "bg-white text-slate-900 hover:bg-slate-50 border border-slate-300",
    pastel: "bg-indigo-100 text-indigo-900 hover:bg-indigo-200 border border-indigo-200",
  };

  return (
    <button {...props} className={`${base} ${styles[variant]} ${className}`}>
      {children}
    </button>
  );
}
