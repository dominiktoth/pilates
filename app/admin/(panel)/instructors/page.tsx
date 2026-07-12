import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { createInstructor, updateInstructor, deleteInstructor } from "@/app/admin/actions";
import { PageTitle, Field, TextArea, SaveButton, DangerButton, AddPanel, ImageField } from "@/components/admin/ui";

export const dynamic = "force-dynamic";
export const metadata = { title: "Oktatók | Admin" };

function InstructorFields({ p }: { p?: { name: string; focus: string; bio: string; image: string; order: number } }) {
  return (
    <>
      <Field label="Név" name="name" defaultValue={p?.name} className="md:col-span-2" />
      <Field label="Fókusz" name="focus" defaultValue={p?.focus} className="md:col-span-2" />
      <TextArea label="Bemutatkozás" name="bio" defaultValue={p?.bio} rows={3} className="md:col-span-4" />
      <ImageField label="Fotó" name="image" defaultValue={p?.image ?? ""} required className="md:col-span-3" />
      <Field label="Sorrend" name="order" type="number" defaultValue={p?.order ?? 0} />
    </>
  );
}

export default async function InstructorsPage() {
  const instructors = await prisma.instructor.findMany({ orderBy: { order: "asc" } });

  return (
    <div className="flex flex-col gap-12">
      <PageTitle
        title="Az oktatók."
        lede="A portrék a főoldal oktatói szekciójában jelennek meg. Annyi oktatót veszel fel, amennyit szeretnél."
      />

      <AddPanel label="Új oktató">
        <form action={createInstructor} className="grid grid-cols-1 gap-5 md:grid-cols-4">
          <InstructorFields />
          <div className="md:col-span-4">
            <SaveButton>Hozzáadás</SaveButton>
          </div>
        </form>
      </AddPanel>

      <div className="flex flex-col gap-6">
        {instructors.map((p) => (
          <div key={p.id} className="border border-charcoal/10 bg-ivory transition-colors hover:border-charcoal/25">
            <div className="flex gap-6 px-6 pt-6">
              <div className="relative hidden aspect-[4/5] w-36 shrink-0 overflow-hidden rounded-lg sm:block">
                <Image src={p.image} alt={p.name} fill className="object-cover" sizes="144px" />
              </div>
              <form action={updateInstructor} className="grid flex-1 grid-cols-1 items-end gap-5 pb-6 md:grid-cols-4">
                <input type="hidden" name="id" value={p.id} />
                <InstructorFields p={p} />
                <SaveButton />
              </form>
            </div>
            <form action={deleteInstructor} className="border-t border-charcoal/10 px-6 py-3 text-right">
              <input type="hidden" name="id" value={p.id} />
              <DangerButton />
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
