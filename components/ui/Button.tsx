import Link from "next/link";

const styles = {
  primary:
    "bg-charcoal text-ivory hover:bg-umber active:translate-y-px",
  primaryOnDark:
    "bg-ivory text-charcoal hover:bg-stone active:translate-y-px",
  outline:
    "border border-charcoal/40 text-charcoal hover:border-charcoal active:translate-y-px",
  outlineOnDark:
    "border border-ivory/40 text-ivory hover:border-ivory active:translate-y-px",
} as const;

export function Button({
  href,
  variant = "primary",
  children,
}: {
  href: string;
  variant?: keyof typeof styles;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`inline-block whitespace-nowrap px-8 py-4 text-xs font-normal uppercase tracking-[0.2em] transition-colors duration-300 ${styles[variant]}`}
    >
      {children}
    </Link>
  );
}
