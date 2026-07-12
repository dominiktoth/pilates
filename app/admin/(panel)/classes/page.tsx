import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { createClassType, updateClassType, deleteClassType } from "@/app/admin/actions";
import { PageTitle, Field, TextArea, SaveButton, DangerButton, AddPanel } from "@/components/admin/ui";

export const dynamic = "force-dynamic";
export const metadata = { title: "Classes | Admin" };

function ClassFields({ c }: { c?: { name: string; description: string; duration: string; level: string; image: string; order: number } }) {
  return (
    <>
      <Field label="Name" name="name" defaultValue={c?.name} className="md:col-span-2" />
      <Field label="Duration" name="duration" defaultValue={c?.duration} placeholder="55 min" />
      <Field label="Level" name="level" defaultValue={c?.level} placeholder="Beginner" />
      <TextArea label="Description" name="description" defaultValue={c?.description} rows={2} className="md:col-span-4" />
      <Field label="Image URL" name="image" defaultValue={c?.image} className="md:col-span-3" />
      <Field label="Order" name="order" type="number" defaultValue={c?.order ?? 0} />
    </>
  );
}

export default async function ClassesPage() {
  const classes = await prisma.classType.findMany({ orderBy: { order: "asc" } });

  return (
    <div className="flex flex-col gap-12">
      <PageTitle
        title="The classes."
        lede="New class types scale the gallery on the homepage automatically. Order controls their position."
      />

      <AddPanel label="Add a class type">
        <form action={createClassType} className="grid grid-cols-1 gap-5 md:grid-cols-4">
          <ClassFields />
          <div className="md:col-span-4">
            <SaveButton>Add class</SaveButton>
          </div>
        </form>
      </AddPanel>

      <div className="flex flex-col gap-6">
        {classes.map((c) => (
          <div key={c.id} className="border border-charcoal/10 bg-ivory transition-colors hover:border-charcoal/25">
            <div className="flex gap-6 px-6 pt-6">
              <div className="relative hidden aspect-[3/4] w-24 shrink-0 overflow-hidden sm:block">
                <Image src={c.image} alt={c.name} fill className="object-cover" sizes="96px" />
              </div>
              <form action={updateClassType} className="grid flex-1 grid-cols-1 items-end gap-5 pb-6 md:grid-cols-4">
                <input type="hidden" name="id" value={c.id} />
                <ClassFields c={c} />
                <SaveButton />
              </form>
            </div>
            <form action={deleteClassType} className="border-t border-charcoal/10 px-6 py-3 text-right">
              <input type="hidden" name="id" value={c.id} />
              <DangerButton />
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
