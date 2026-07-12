import { PrismaClient } from "@prisma/client";
import {
  hero,
  about,
  classTypes,
  instructors,
  schedule,
  events,
  membersOnly,
  faqs,
  contact,
  footer,
  mantra,
} from "../lib/content";

const prisma = new PrismaClient();

// Idempotens: csak az üres táblákat tölti fel, így az újrafuttatás
// sosem írja felül a CMS-ben végzett módosításokat.
async function main() {
  const settings: Record<string, unknown> = {
    hero,
    about,
    membersOnly: {
      eyebrow: membersOnly.eyebrow,
      headline: membersOnly.headline,
      body: membersOnly.body,
      cta: membersOnly.cta,
    },
    contact,
    footer,
    mantra,
  };
  for (const [key, value] of Object.entries(settings)) {
    await prisma.setting.upsert({
      where: { key },
      create: { key, value: value as object },
      update: {},
    });
  }

  if ((await prisma.classType.count()) === 0) {
    await prisma.classType.createMany({
      data: classTypes.map((c, order) => ({ ...c, order })),
    });
  }

  if ((await prisma.instructor.count()) === 0) {
    await prisma.instructor.createMany({
      data: instructors.map((p, order) => ({ ...p, order })),
    });
  }

  if ((await prisma.scheduleSession.count()) === 0) {
    await prisma.scheduleSession.createMany({
      data: schedule.flatMap((d, dayIdx) =>
        d.sessions.map((s, order) => ({
          day: d.day,
          time: s.time,
          className: s.className,
          instructorName: s.instructor,
          spots: s.spots,
          order: dayIdx * 100 + order,
        }))
      ),
    });
  }

  if ((await prisma.studioEvent.count()) === 0) {
    await prisma.studioEvent.createMany({
      data: events.map((e, order) => ({ ...e, order })),
    });
  }

  if ((await prisma.memberVideo.count()) === 0) {
    await prisma.memberVideo.createMany({
      data: membersOnly.videos.map((v, order) => ({ ...v, order })),
    });
  }

  if ((await prisma.faq.count()) === 0) {
    await prisma.faq.createMany({
      data: faqs.map((f, order) => ({ ...f, order })),
    });
  }

  console.log("Seed kész.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
