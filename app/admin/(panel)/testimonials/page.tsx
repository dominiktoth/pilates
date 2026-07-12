import { prisma } from "@/lib/prisma";
import { createTestimonial, updateTestimonial, deleteTestimonial } from "@/app/admin/actions";
import { PageTitle, Field, TextArea, SaveButton, DangerButton, AddPanel } from "@/components/admin/ui";

export const dynamic = "force-dynamic";
export const metadata = { title: "Testimonials | Admin" };

export default async function TestimonialsPage() {
  const testimonials = await prisma.testimonial.findMany({ orderBy: { order: "asc" } });

  return (
    <div className="flex flex-col gap-12">
      <PageTitle
        title="Testimonials."
        lede="The first quote by order is displayed large and centered. Keep quotes to three lines."
      />

      <AddPanel label="Add a testimonial">
        <form action={createTestimonial} className="grid grid-cols-1 gap-5 md:grid-cols-3">
          <TextArea label="Quote" name="quote" rows={2} className="md:col-span-3" />
          <Field label="Name" name="name" placeholder="Dóra M." />
          <Field label="Detail" name="detail" placeholder="Member since 2024" />
          <Field label="Order" name="order" type="number" defaultValue={testimonials.length} />
          <div className="md:col-span-3">
            <SaveButton>Add testimonial</SaveButton>
          </div>
        </form>
      </AddPanel>

      <div className="flex flex-col gap-6">
        {testimonials.map((t) => (
          <div key={t.id} className="border border-charcoal/10 bg-ivory transition-colors hover:border-charcoal/25">
            <form action={updateTestimonial} className="grid grid-cols-1 items-end gap-5 px-6 py-6 md:grid-cols-3">
              <input type="hidden" name="id" value={t.id} />
              <TextArea label="Quote" name="quote" defaultValue={t.quote} rows={2} className="md:col-span-3" />
              <Field label="Name" name="name" defaultValue={t.name} />
              <Field label="Detail" name="detail" defaultValue={t.detail} />
              <Field label="Order" name="order" type="number" defaultValue={t.order} />
              <SaveButton />
            </form>
            <form action={deleteTestimonial} className="border-t border-charcoal/10 px-6 py-3 text-right">
              <input type="hidden" name="id" value={t.id} />
              <DangerButton />
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
