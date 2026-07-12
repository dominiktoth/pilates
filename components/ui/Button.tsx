import Link from "next/link";

const styles = {
  primary:
    "bg-charcoal text-ivory hover:bg-clay active:translate-y-px",
  outline:
    "border border-charcoal/40 text-charcoal hover:border-clay hover:text-clay active:translate-y-px",
  primaryOnDark:
    "bg-ivory text-night hover:bg-plaster hover:text-night active:translate-y-px",
  outlineOnDark:
    "border border-ivory/40 text-ivory hover:border-plaster hover:text-plaster active:translate-y-px",
} as const;

export function Button({
  href,
  variant = "primary",
  external = false,
  children,
}: {
  href: string;
  variant?: keyof typeof styles;
  external?: boolean;
  children: React.ReactNode;
}) {
  const className = `inline-block whitespace-nowrap rounded-full px-8 py-4 text-xs font-normal uppercase tracking-[0.2em] transition-colors duration-300 ${styles[variant]}`;
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}
