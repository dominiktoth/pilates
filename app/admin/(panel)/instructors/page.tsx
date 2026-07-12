import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { createInstructor, updateInstructor, deleteInstructor } from "@/app/admin/actions";
import { PageTitle, Field, TextArea, SaveButton, DangerButton, AddPanel } from "@/components/admin/ui";

export const dynamic = "force-dynamic";
export const metadata = { title: "Instructors | Admin" };

function InstructorFields({ p }: { p?: { name: string; focus: string; bio: string; image: string; order: number } }) {
  return (
    <>
      <Field label="Name" name="name" defaultValue={p?.name} className="md:col-span-2" />
      <Field label="Focus" name="focus" defaultValue={p?.focus} className="md:col-span-2" />
      <TextArea label="Bio" name="bio" defaultValue={p?.bio} rows={2} className="md:col-span-4" />
      <Field label="Image URL" name="image" defaultValue={p?.image} className="md:col-span-3" />
      <Field label="Order" name="order" type="number" defaultValue={p?.order ?? 0} />
    </>
  );
}

export default async function InstructorsPage() {
  const instructors = await prisma.instructor.findMany({ orderBy: { order: "asc" } });

  return (
    <div className="flex flex-col gap-12">
      <PageTitle
        title="The instructors."
        lede="Portraits appear in the hover index on the homepage. Add as many as the team grows."
      />

      <AddPanel label="Add an instructor">
        <form action={createInstructor} className="grid grid-cols-1 gap-5 md:grid-cols-4">
          <InstructorFields />
          <div className="md:col-span-4">
            <SaveButton>Add instructor</SaveButton>
          </div>
        </form>
      </AddPanel>

      <div className="flex flex-col gap-6">
        {instructors.map((p) => (
          <div key={p.id} className="border border-charcoal/10 bg-ivory transition-colors hover:border-charcoal/25">
            <div className="flex gap-6 px-6 pt-6">
              <div className="relative hidden aspect-[4/5] w-24 shrink-0 overflow-hidden sm:block">
                <Image src={p.image} alt={p.name} fill className="object-cover" sizes="96px" />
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
