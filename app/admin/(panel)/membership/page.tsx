import { prisma } from "@/lib/prisma";
import { getCms } from "@/lib/cms";
import {
  saveMembershipMeta,
  createMembershipItem,
  updateMembershipItem,
  deleteMembershipItem,
} from "@/app/admin/actions";
import { PageTitle, Field, TextArea, SaveButton, DangerButton, AddPanel } from "@/components/admin/ui";

export const dynamic = "force-dynamic";
export const metadata = { title: "Membership | Admin" };

export default async function MembershipPage() {
  const cms = await getCms();
  const items = await prisma.membershipItem.findMany({ orderBy: { order: "asc" } });

  return (
    <div className="flex flex-col gap-12">
      <PageTitle
        title="Membership."
        lede="The price is displayed very large on the homepage. Keep the note short."
      />

      <section className="border border-charcoal/10 bg-ivory px-6 py-6">
        <h2 className="font-serif text-2xl font-light">Pricing</h2>
        <form action={saveMembershipMeta} className="mt-6 grid grid-cols-1 items-end gap-5 md:grid-cols-3">
          <Field label="Headline" name="headline" defaultValue={cms.membership.headline} />
          <Field label="Price" name="price" defaultValue={cms.membership.price} />
          <Field label="Price note" name="priceNote" defaultValue={cms.membership.priceNote} />
          <SaveButton />
        </form>
      </section>

      <AddPanel label="Add an included benefit">
        <form action={createMembershipItem} className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <Field label="Title" name="title" />
          <TextArea label="Body" name="body" rows={2} className="md:col-span-2" />
          <Field label="Order" name="order" type="number" defaultValue={items.length} />
          <div className="md:col-span-3">
            <SaveButton>Add benefit</SaveButton>
          </div>
        </form>
      </AddPanel>

      <div className="flex flex-col gap-6">
        {items.map((m) => (
          <div key={m.id} className="border border-charcoal/10 bg-ivory transition-colors hover:border-charcoal/25">
            <form action={updateMembershipItem} className="grid grid-cols-1 items-end gap-5 px-6 py-6 md:grid-cols-4">
              <input type="hidden" name="id" value={m.id} />
              <Field label="Title" name="title" defaultValue={m.title} />
              <TextArea label="Body" name="body" defaultValue={m.body} rows={2} className="md:col-span-2" />
              <Field label="Order" name="order" type="number" defaultValue={m.order} />
              <SaveButton />
            </form>
            <form action={deleteMembershipItem} className="border-t border-charcoal/10 px-6 py-3 text-right">
              <input type="hidden" name="id" value={m.id} />
              <DangerButton />
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
