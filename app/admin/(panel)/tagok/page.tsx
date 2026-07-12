import { prisma } from "@/lib/prisma";
import {
  toggleMembership,
  deleteMemberUser,
  importMembersFromMotibro,
  updateBookingCount,
} from "@/app/admin/actions";
import { PageTitle, DangerButton, SaveButton, TextArea } from "@/components/admin/ui";

export const dynamic = "force-dynamic";
export const metadata = { title: "Regisztrációk | Admin" };

export default async function MembersAdminPage({
  searchParams,
}: {
  searchParams: Promise<{ imp?: string; uj?: string; frissitve?: string; nincs?: string; tobbinincs?: string }>;
}) {
  const sp = await searchParams;
  const [users, thresholdSetting] = await Promise.all([
    prisma.user.findMany({ orderBy: { createdAt: "desc" } }),
    prisma.setting.findUnique({ where: { key: "tagsagKuszob" } }),
  ]);
  const threshold =
    typeof thresholdSetting?.value === "number" ? thresholdSetting.value : 8;
  const memberCount = users.filter((u) => u.isMember).length;
  const missing = sp.nincs ? sp.nincs.split(",").filter(Boolean) : [];

  return (
    <div className="flex flex-col gap-12">
      <PageTitle
        title="Regisztrációk."
        lede={`A tagság ${threshold} lefoglalt óra után jár, a Motibro-export feltöltésével; kézzel is adható. Jelenleg ${users.length} regisztrált vendég, ebből ${memberCount} tag.`}
      />

      {/* Motibro foglalás-import */}
      <section className="border border-charcoal/10 bg-ivory px-6 py-6">
        <h2 className="font-serif text-2xl font-light">Motibro foglalások feltöltése</h2>
        <p className="mt-2 max-w-[64ch] text-sm text-charcoal/60">
          Exportáld a Motibróból a foglalásokat az előző feltöltés óta eltelt
          időszakra, és töltsd fel a CSV-t (vagy másold be a tartalmát). Egy
          sor = egy foglalás; a foglalások vendégenként összeadódnak, és aki
          eléri a küszöböt, automatikusan tagságot kap. Ugyanazt az exportot
          ne töltsd fel kétszer; ha mégis megtörtént, a vendégsorban kézzel
          javíthatod a számot.
        </p>
        {sp.imp === "ures" && (
          <p className="mt-4 border border-red-900/20 bg-red-900/5 px-4 py-3 text-sm text-red-900">
            Nem találtunk e-mail címet a beküldött tartalomban.
          </p>
        )}
        {sp.imp === "ok" && (
          <div className="mt-4 border border-charcoal/15 bg-sand/50 px-4 py-3 text-sm text-charcoal/80">
            <p>
              {sp.frissitve} vendég foglalásszáma frissült, {sp.uj} új tag.
            </p>
            {missing.length > 0 && (
              <p className="mt-1 text-charcoal/60">
                Még nem regisztráltak az oldalon: {missing.join(", ")}
                {Number(sp.tobbinincs) > 0 && ` és további ${sp.tobbinincs} cím`}.
              </p>
            )}
          </div>
        )}
        <form action={importMembersFromMotibro} className="mt-6 grid grid-cols-1 gap-5">
          <label className="flex w-fit flex-col gap-2">
            <span className="text-[11px] uppercase tracking-[0.18em] text-umber">
              Tagsági küszöb (foglalt órák száma)
            </span>
            <input
              type="number"
              name="threshold"
              min={1}
              defaultValue={threshold}
              className="w-32 border border-charcoal/20 bg-ivory px-3.5 py-2.5 text-sm outline-none transition-colors focus:border-charcoal"
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-[11px] uppercase tracking-[0.18em] text-umber">
              Motibro CSV-export
            </span>
            <input
              type="file"
              name="csvFile"
              accept=".csv,text/csv,text/plain"
              className="w-full text-sm text-charcoal/70 file:mr-4 file:cursor-pointer file:border file:border-charcoal/25 file:bg-ivory file:px-4 file:py-2 file:text-[11px] file:uppercase file:tracking-[0.18em] file:text-charcoal hover:file:border-charcoal"
            />
          </label>
          <TextArea
            label="vagy bemásolt sorok (egy sor = egy foglalás)"
            name="emails"
            rows={3}
            required={false}
          />
          <div>
            <SaveButton>Feltöltés és tagságok frissítése</SaveButton>
          </div>
        </form>
      </section>

      {users.length === 0 ? (
        <div className="border border-dashed border-charcoal/20 bg-ivory px-8 py-16 text-center">
          <p className="font-serif text-2xl font-light">Még nincs regisztrált vendég.</p>
          <p className="mt-3 text-sm text-charcoal/60">
            Amint valaki regisztrál az oldalon, itt fog megjelenni, a
            foglalásai pedig a Motibro-importtal gyűlnek.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {users.map((u) => (
            <div
              key={u.id}
              className="flex flex-col gap-4 border border-charcoal/10 bg-ivory px-6 py-5 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <p className="font-serif text-xl font-light">
                  {u.name ?? "Névtelen vendég"}
                  {u.isMember && (
                    <span className="ml-3 rounded-full bg-charcoal px-3 py-1 align-middle text-[10px] uppercase tracking-[0.18em] text-ivory">
                      Tag
                    </span>
                  )}
                </p>
                <p className="mt-1 text-sm text-charcoal/60">
                  {u.email} · regisztrált: {u.createdAt.toLocaleDateString("hu-HU")}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                {/* Foglalásszám kijelzés + kézi javítás */}
                <form action={updateBookingCount} className="flex items-center gap-2">
                  <input type="hidden" name="id" value={u.id} />
                  <input
                    type="number"
                    name="count"
                    min={0}
                    defaultValue={u.motibroBookings}
                    className="w-20 border border-charcoal/20 bg-ivory px-3 py-2 text-sm outline-none transition-colors focus:border-charcoal"
                    aria-label="Foglalások száma"
                  />
                  <span className="text-sm text-charcoal/60">/ {threshold} foglalás</span>
                  <button
                    type="submit"
                    className="border border-charcoal/25 px-4 py-2 text-[11px] uppercase tracking-[0.18em] text-charcoal/70 transition-colors hover:border-charcoal hover:text-charcoal"
                  >
                    Mentés
                  </button>
                </form>
                <form action={toggleMembership}>
                  <input type="hidden" name="id" value={u.id} />
                  <button
                    type="submit"
                    className={`px-6 py-2.5 text-[11px] uppercase tracking-[0.18em] transition-colors active:translate-y-px ${
                      u.isMember
                        ? "border border-charcoal/25 text-charcoal/70 hover:border-charcoal hover:text-charcoal"
                        : "bg-charcoal text-ivory hover:bg-umber"
                    }`}
                  >
                    {u.isMember ? "Tagság visszavonása" : "Taggá teszem"}
                  </button>
                </form>
                <form action={deleteMemberUser}>
                  <input type="hidden" name="id" value={u.id} />
                  <DangerButton>Törlés</DangerButton>
                </form>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
