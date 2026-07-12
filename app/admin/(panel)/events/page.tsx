import { prisma } from "@/lib/prisma";
import { createEvent, updateEvent, deleteEvent } from "@/app/admin/actions";
import { PageTitle, Field, TextArea, SaveButton, DangerButton, AddPanel } from "@/components/admin/ui";

export const dynamic = "force-dynamic";
export const metadata = { title: "Events | Admin" };

const KINDS = ["Workshop", "Special event", "Community session"];

function EventFields({ e }: { e?: { kind: string; date: string; title: string; description: string; image: string | null; featured: boolean; order: number } }) {
  return (
    <>
      <label className="flex flex-col gap-2">
        <span className="text-[11px] uppercase tracking-[0.18em] text-umber">Kind</span>
        <select
          name="kind"
          defaultValue={e?.kind ?? KINDS[0]}
          className="border border-charcoal/20 bg-ivory px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-charcoal"
        >
          {KINDS.map((k) => (
            <option key={k}>{k}</option>
          ))}
        </select>
      </label>
      <Field label="Date" name="date" defaultValue={e?.date} placeholder="26 July 2026" />
      <Field label="Title" name="title" defaultValue={e?.title} className="md:col-span-2" />
      <TextArea label="Description" name="description" defaultValue={e?.description} rows={2} className="md:col-span-4" />
      <Field label="Image URL (featured only)" name="image" defaultValue={e?.image ?? ""} required={false} className="md:col-span-2" />
      <Field label="Order" name="order" type="number" defaultValue={e?.order ?? 0} />
      <label className="flex items-center gap-3 pb-2.5">
        <input type="checkbox" name="featured" defaultChecked={e?.featured} className="h-4 w-4 accent-charcoal" />
        <span className="text-[11px] uppercase tracking-[0.18em] text-umber">Featured</span>
      </label>
    </>
  );
}

export default async function EventsPage() {
  const events = await prisma.studioEvent.findMany({ orderBy: { order: "asc" } });

  return (
    <div className="flex flex-col gap-12">
      <PageTitle
        title="Upcoming events."
        lede="One featured event gets the large image treatment; the rest appear as editorial rows."
      />

      <AddPanel label="Add an event">
        <form action={createEvent} className="grid grid-cols-1 gap-5 md:grid-cols-4">
          <EventFields />
          <div className="md:col-span-4">
            <SaveButton>Add event</SaveButton>
          </div>
        </form>
      </AddPanel>

      <div className="flex flex-col gap-6">
        {events.map((e) => (
          <div key={e.id} className="border border-charcoal/10 bg-ivory transition-colors hover:border-charcoal/25">
            <form action={updateEvent} className="grid grid-cols-1 items-end gap-5 px-6 py-6 md:grid-cols-4">
              <input type="hidden" name="id" value={e.id} />
              <EventFields e={e} />
              <SaveButton />
            </form>
            <form action={deleteEvent} className="border-t border-charcoal/10 px-6 py-3 text-right">
              <input type="hidden" name="id" value={e.id} />
              <DangerButton />
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
