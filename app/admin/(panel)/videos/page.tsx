import Image from "next/image";
import { prisma } from "@/lib/prisma";
import { createMemberVideo, updateMemberVideo, deleteMemberVideo } from "@/app/admin/actions";
import { PageTitle, Field, SaveButton, DangerButton, AddPanel } from "@/components/admin/ui";

export const dynamic = "force-dynamic";
export const metadata = { title: "Member videos | Admin" };

export default async function VideosPage() {
  const videos = await prisma.memberVideo.findMany({ orderBy: { order: "asc" } });

  return (
    <div className="flex flex-col gap-12">
      <PageTitle
        title="The member library."
        lede="These appear in the dark Members Only section. The first video by order is featured large. Video file upload arrives with the member platform; for now each entry holds a cover image."
      />

      <AddPanel label="Add a video">
        <form action={createMemberVideo} className="grid grid-cols-1 gap-5 md:grid-cols-4">
          <Field label="Title" name="title" className="md:col-span-2" />
          <Field label="Duration" name="duration" placeholder="24 min" />
          <Field label="Order" name="order" type="number" defaultValue={videos.length} />
          <Field label="Cover image URL" name="image" className="md:col-span-4" />
          <div className="md:col-span-4">
            <SaveButton>Add video</SaveButton>
          </div>
        </form>
      </AddPanel>

      <div className="flex flex-col gap-6">
        {videos.map((v) => (
          <div key={v.id} className="border border-charcoal/10 bg-ivory transition-colors hover:border-charcoal/25">
            <div className="flex gap-6 px-6 pt-6">
              <div className="relative hidden aspect-video w-32 shrink-0 overflow-hidden sm:block">
                <Image src={v.image} alt={v.title} fill className="object-cover" sizes="128px" />
              </div>
              <form action={updateMemberVideo} className="grid flex-1 grid-cols-1 items-end gap-5 pb-6 md:grid-cols-4">
                <input type="hidden" name="id" value={v.id} />
                <Field label="Title" name="title" defaultValue={v.title} className="md:col-span-2" />
                <Field label="Duration" name="duration" defaultValue={v.duration} />
                <Field label="Order" name="order" type="number" defaultValue={v.order} />
                <Field label="Cover image URL" name="image" defaultValue={v.image} className="md:col-span-3" />
                <SaveButton />
              </form>
            </div>
            <form action={deleteMemberVideo} className="border-t border-charcoal/10 px-6 py-3 text-right">
              <input type="hidden" name="id" value={v.id} />
              <DangerButton />
            </form>
          </div>
        ))}
      </div>
    </div>
  );
}
