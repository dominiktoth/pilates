import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin | The Pilates Hub" };

export default async function AdminHome() {
  const [classes, instructors, events, videos, users, members] = await Promise.all([
    prisma.classType.count(),
    prisma.instructor.count(),
    prisma.studioEvent.count(),
    prisma.memberVideo.count(),
    prisma.user.count(),
    prisma.user.count({ where: { isMember: true } }),
  ]);

  const stats = [
    { label: "Óratípusok", value: classes, href: "/admin/classes" },
    { label: "Oktatók", value: instructors, href: "/admin/instructors" },
    { label: "Események", value: events, href: "/admin/events" },
    { label: "Tagsági videók", value: videos, href: "/admin/videos" },
    { label: `Regisztrációk (${members} tag)`, value: users, href: "/admin/tagok" },
  ];

  return (
    <div>
      <header className="border-b border-charcoal/10 pb-8">
        <p className="text-[11px] uppercase tracking-[0.18em] text-umber">Áttekintés</p>
        <h1 className="mt-3 font-serif text-5xl font-light leading-[1.02]">
          Örülünk, hogy itt vagy.
        </h1>
        <p className="mt-3 max-w-[60ch] text-sm text-charcoal/60">
          Az oldal minden tartalma innen szerkeszthető. A módosítások mentés
          után azonnal megjelennek az oldalon.
        </p>
      </header>

      <div className="mt-12 grid grid-cols-2 gap-px border border-charcoal/10 bg-charcoal/10 md:grid-cols-3">
        {stats.map((s) => (
          <Link
            key={s.label}
            href={s.href}
            className="group bg-ivory px-8 py-10 transition-colors hover:bg-sand/60"
          >
            <p className="font-serif text-6xl font-light leading-none">{s.value}</p>
            <p className="mt-4 text-[11px] uppercase tracking-[0.18em] text-umber">
              {s.label}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}
