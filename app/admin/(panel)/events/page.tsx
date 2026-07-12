import { prisma } from "@/lib/prisma";
import { createEvent, updateEvent, deleteEvent } from "@/app/admin/actions";
import { PageTitle, Field, TextArea, SaveButton, DangerButton, AddPanel, ImageField } from "@/components/admin/ui";

export const dynamic = "force-dynamic";
export const metadata = { title: "Események | Admin" };

const KINDS = ["Workshop", "Közösségi alkalom", "Különleges esemény", "Hír", "Tagoknak"];

function EventFields({ e }: { e?: { kind: string; date: string; title: string; description: string; image: string | null; featured: boolean; membersOnly: boolean; order: number } }) {
  return (
    <>
      <label className="flex flex-col gap-2">
        <span className="text-[11px] uppercase tracking-[0.18em] text-umber">Típus</span>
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
      <Field label="Dátum" name="date" defaultValue={e?.date} placeholder="2026. július 26." />
      <Field label="Cím" name="title" defaultValue={e?.title} className="md:col-span-2" />
      <TextArea label="Leírás" name="description" defaultValue={e?.description} rows={2} className="md:col-span-4" />
      <ImageField label="Kép (a kiemeltnél és az aloldalon)" name="image" defaultValue={e?.image ?? ""} className="md:col-span-2" />
      <Field label="Sorrend" name="order" type="number" defaultValue={e?.order ?? 0} />
      <div className="flex items-center gap-6 pb-2.5">
        <label className="flex items-center gap-3">
          <input type="checkbox" name="featured" defaultChecked={e?.featured} className="h-4 w-4 accent-charcoal" />
          <span className="text-[11px] uppercase tracking-[0.18em] text-umber">Kiemelt</span>
        </label>
        <label className="flex items-center gap-3">
          <input type="checkbox" name="membersOnly" defaultChecked={e?.membersOnly} className="h-4 w-4 accent-charcoal" />
          <span className="text-[11px] uppercase tracking-[0.18em] text-umber">Csak tagoknak</span>
        </label>
      </div>
    </>
  );
}

export default async function EventsPage() {
  const events = await prisma.studioEvent.findMany({
    orderBy: { order: "asc" },
    include: { signups: { include: { user: true }, orderBy: { createdAt: "asc" } } },
  });

  return (
    <div className="flex flex-col gap-12">
      <PageTitle
        title="Események és hírek."
        lede="A kiemelt esemény kapja a nagy képes megjelenést, a többi szerkesztőségi sorként jelenik meg. A „csak tagoknak” jelölésű események kizárólag a tagsági oldalon látszanak."
      />

      <AddPanel label="Új esemény">
        <form action={createEvent} className="grid grid-cols-1 gap-5 md:grid-cols-4">
          <EventFields />
          <div className="md:col-span-4">
            <SaveButton>Hozzáadás</SaveButton>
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
            {/* Jelentkezett tagok */}
            <div className="border-t border-charcoal/10 px-6 py-4">
              <p className="text-[11px] uppercase tracking-[0.18em] text-umber">
                Jelentkezők ({e.signups.length})
              </p>
              {e.signups.length > 0 ? (
                <ul className="mt-3 flex flex-col gap-1.5">
                  {e.signups.map((s) => (
                    <li key={s.id} className="text-sm text-charcoal/80">
                      {s.user.name ?? "Névtelen"}
                      <span className="text-charcoal/50"> · {s.user.email} · {s.createdAt.toLocaleDateString("hu-HU")}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="mt-2 text-sm text-charcoal/50">Még nincs jelentkező.</p>
              )}
            </div>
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
