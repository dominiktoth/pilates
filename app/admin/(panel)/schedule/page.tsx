import { prisma } from "@/lib/prisma";
import { DAYS } from "@/lib/cms";
import { createSession, updateSession, deleteSession } from "@/app/admin/actions";
import { PageTitle, Field, SaveButton, DangerButton, AddPanel } from "@/components/admin/ui";

export const dynamic = "force-dynamic";
export const metadata = { title: "Schedule | Admin" };

function DaySelect({ defaultValue }: { defaultValue?: string }) {
  return (
    <label className="flex flex-col gap-2">
      <span className="text-[11px] uppercase tracking-[0.18em] text-umber">Day</span>
      <select
        name="day"
        defaultValue={defaultValue ?? "Monday"}
        className="border border-charcoal/20 bg-ivory px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-charcoal"
      >
        {DAYS.map((d) => (
          <option key={d}>{d}</option>
        ))}
      </select>
    </label>
  );
}

export default async function SchedulePage() {
  const sessions = await prisma.scheduleSession.findMany({
    orderBy: [{ order: "asc" }, { time: "asc" }],
  });

  return (
    <div className="flex flex-col gap-12">
      <PageTitle
        title="Weekly schedule."
        lede="Sessions are grouped by day on the site. Spots left is shown to visitors."
      />

      <AddPanel label="Add a session">
        <form action={createSession} className="grid grid-cols-2 gap-5 md:grid-cols-5">
          <DaySelect />
          <Field label="Time" name="time" placeholder="07:30" />
          <Field label="Class" name="className" />
          <Field label="Instructor" name="instructorName" />
          <Field label="Spots" name="spots" type="number" defaultValue={8} />
          <div className="col-span-2 md:col-span-5">
            <SaveButton>Add session</SaveButton>
          </div>
        </form>
      </AddPanel>

      {DAYS.filter((d) => sessions.some((s) => s.day === d)).map((day) => (
        <section key={day}>
          <h2 className="font-serif text-3xl font-light">{day}</h2>
          <div className="mt-5 flex flex-col gap-4">
            {sessions
              .filter((s) => s.day === day)
              .map((s) => (
                <div key={s.id} className="border border-charcoal/10 bg-ivory px-6 py-5 transition-colors hover:border-charcoal/25">
                  <form action={updateSession} className="grid grid-cols-2 items-end gap-5 md:grid-cols-6">
                    <input type="hidden" name="id" value={s.id} />
                    <DaySelect defaultValue={s.day} />
                    <Field label="Time" name="time" defaultValue={s.time} />
                    <Field label="Class" name="className" defaultValue={s.className} />
                    <Field label="Instructor" name="instructorName" defaultValue={s.instructorName} />
                    <Field label="Spots" name="spots" type="number" defaultValue={s.spots} />
                    <SaveButton />
                  </form>
                  <form action={deleteSession} className="mt-3 text-right">
                    <input type="hidden" name="id" value={s.id} />
                    <DangerButton />
                  </form>
                </div>
              ))}
          </div>
        </section>
      ))}
    </div>
  );
}
