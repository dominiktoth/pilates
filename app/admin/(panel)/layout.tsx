import Link from "next/link";
import { logout } from "@/app/admin/actions";

const items = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/settings", label: "Hero & Copy" },
  { href: "/admin/schedule", label: "Schedule" },
  { href: "/admin/classes", label: "Classes" },
  { href: "/admin/instructors", label: "Instructors" },
  { href: "/admin/events", label: "Events" },
  { href: "/admin/membership", label: "Membership" },
  { href: "/admin/videos", label: "Member Videos" },
  { href: "/admin/testimonials", label: "Testimonials" },
  { href: "/admin/faq", label: "FAQ" },
];

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[100dvh]">
      <aside className="sticky top-0 flex h-[100dvh] w-64 shrink-0 flex-col border-r border-charcoal/10 bg-sand/60 px-8 py-10">
        <Link href="/admin" className="font-serif text-2xl font-light leading-tight">
          The Pilates Hub
        </Link>
        <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-umber">Studio admin</p>

        <nav className="mt-12 flex flex-col gap-1" aria-label="Admin">
          {items.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="border-l border-transparent px-4 py-2 text-sm text-charcoal/70 transition-colors hover:border-charcoal hover:text-charcoal"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="mt-auto flex flex-col gap-4">
          <Link
            href="/"
            className="text-sm text-charcoal/60 underline decoration-taupe underline-offset-4 hover:text-charcoal"
          >
            View site
          </Link>
          <form action={logout}>
            <button
              type="submit"
              className="text-[11px] uppercase tracking-[0.18em] text-charcoal/50 transition-colors hover:text-charcoal"
            >
              Sign out
            </button>
          </form>
        </div>
      </aside>

      <main className="min-w-0 flex-1 px-10 py-12 lg:px-16">
        <div className="mx-auto max-w-4xl">{children}</div>
      </main>
    </div>
  );
}
