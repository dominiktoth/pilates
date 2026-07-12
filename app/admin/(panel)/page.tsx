import Link from "next/link";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin | The Pilates Hub" };

export default async function AdminHome() {
  const [sessions, classes, instructors, events, videos, bookings] = await Promise.all([
    prisma.scheduleSession.count(),
    prisma.classType.count(),
    prisma.instructor.count(),
    prisma.studioEvent.count(),
    prisma.memberVideo.count(),
    prisma.booking.count(),
  ]);

  const stats = [
    { label: "Weekly sessions", value: sessions, href: "/admin/schedule" },
    { label: "Class types", value: classes, href: "/admin/classes" },
    { label: "Instructors", value: instructors, href: "/admin/instructors" },
    { label: "Events", value: events, href: "/admin/events" },
    { label: "Member videos", value: videos, href: "/admin/videos" },
    { label: "Bookings", value: bookings, href: "/admin" },
  ];

  return (
    <div>
      <header className="border-b border-charcoal/10 pb-8">
        <p className="text-[11px] uppercase tracking-[0.18em] text-umber">Overview</p>
        <h1 className="mt-3 font-serif text-5xl font-light leading-[1.02]">
          Good to see you.
        </h1>
        <p className="mt-3 max-w-[60ch] text-sm text-charcoal/60">
          Everything on the website is editable from here. Changes appear on the
          site immediately after saving.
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
