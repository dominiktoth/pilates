import { prisma } from "@/lib/prisma";
import { createFaq, updateFaq, deleteFaq } from "@/app/admin/actions";
import { PageTitle, Field, TextArea, SaveButton, DangerButton, AddPanel } from "@/components/admin/ui";

export const dynamic = "force-dynamic";
export const metadata = { title: "FAQ | Admin" };

export default async function FaqPage() {
  const faqs = await prisma.faq.findMany({ orderBy: { order: "asc" } });

  return (
    <div className="flex flex-col gap-12">
      <PageTitle title="Frequently asked." lede="Shown as the accordion before the contact section." />

      <AddPanel label="Add a question">
        <form action={createFaq} className="grid grid-cols-1 gap-5">
          <Field label="Question" name="question" />
          <TextArea label="Answer" name="answer" rows={3} />
          <Field label="Order" name="order" type="number" defaultValue={faqs.length} className="max-w-40" />
          <div>
            <SaveButton>Add question</SaveButton>
          </div>
        </form>
      </AddPanel>

      <div className="flex flex-col gap-6">
        {faqs.map((f) => (
          <div key={f.id} className="border border-charcoal/10 bg-ivory transition-colors hover:border-charcoal/25">
            <form action={updateFaq} className="grid grid-cols-1 gap-5 px-6 py-6">
              <input type="hidden" name="id" value={f.id} />
              <Field label="Question" name="question" defaultValue={f.question} />
              <TextArea label="Answer" name="answer" defaultValue={f.answer} rows={3} />
              <div className="flex items-end justify-between gap-5">
                <Field label="Order" name="order" type="number" defaultValue={f.order} className="max-w-40" />
                <SaveButton />
              </div>
            </form>
            <form action={deleteFaq} className="border-t border-charcoal/10 px-6 py-3 text-right">
              <input type="hidden" name="id" value={f.id} />
              <DangerButton />
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
