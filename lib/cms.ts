import { cache } from "react";
import { prisma } from "@/lib/prisma";
import * as defaults from "@/lib/content";
import type {
  ClassType,
  Instructor,
  ScheduleDay,
  StudioEvent,
  MemberVideo,
  Faq,
} from "@/lib/content";

export type SiteCopy = {
  hero: typeof defaults.hero;
  about: typeof defaults.about;
  membersOnly: Omit<typeof defaults.membersOnly, "videos">;
  contact: typeof defaults.contact;
  footer: typeof defaults.footer;
  mantra: string[];
  motibro: typeof defaults.motibro;
};

export type Cms = SiteCopy & {
  classTypes: ClassType[];
  instructors: Instructor[];
  schedule: ScheduleDay[];
  events: StudioEvent[];
  memberVideos: MemberVideo[];
  faqs: Faq[];
};

export const DAYS = [
  "Hétfő",
  "Kedd",
  "Szerda",
  "Csütörtök",
  "Péntek",
  "Szombat",
  "Vasárnap",
] as const;

const copyDefaults: SiteCopy = {
  hero: defaults.hero,
  about: defaults.about,
  membersOnly: {
    eyebrow: defaults.membersOnly.eyebrow,
    headline: defaults.membersOnly.headline,
    body: defaults.membersOnly.body,
    cta: defaults.membersOnly.cta,
  },
  contact: defaults.contact,
  footer: defaults.footer,
  mantra: defaults.mantra,
  motibro: defaults.motibro,
};

function groupSchedule(
  sessions: { day: string; time: string; className: string; instructorName: string; spots: number }[]
): ScheduleDay[] {
  return DAYS.filter((day) => sessions.some((s) => s.day === day)).map((day) => ({
    day,
    sessions: sessions
      .filter((s) => s.day === day)
      .map((s) => ({
        time: s.time,
        className: s.className,
        instructor: s.instructorName,
        spots: s.spots,
      })),
  }));
}

// Egyetlen kérés-szinten cache-elt lekérés mindenre, ami a főoldalhoz kell.
// Üres/elérhetetlen adatbázisnál a seed-tartalomra esik vissza, így az
// oldal minden környezetben renderel.
export const getCms = cache(async (): Promise<Cms> => {
  try {
    const [settings, classTypes, instructors, sessions, events, videos, faqs] =
      await Promise.all([
        prisma.setting.findMany(),
        prisma.classType.findMany({ orderBy: { order: "asc" } }),
        prisma.instructor.findMany({ orderBy: { order: "asc" } }),
        prisma.scheduleSession.findMany({ orderBy: [{ order: "asc" }, { time: "asc" }] }),
        prisma.studioEvent.findMany({ orderBy: { order: "asc" } }),
        prisma.memberVideo.findMany({ orderBy: { order: "asc" } }),
        prisma.faq.findMany({ orderBy: { order: "asc" } }),
      ]);

    const copy = { ...copyDefaults };
    for (const s of settings) {
      if (s.key in copy) {
        (copy as Record<string, unknown>)[s.key] = s.value;
      }
    }

    return {
      ...copy,
      classTypes: classTypes.length ? classTypes : defaults.classTypes,
      instructors: instructors.length ? instructors : defaults.instructors,
      schedule: sessions.length ? groupSchedule(sessions) : defaults.schedule,
      events: events.length ? (events as StudioEvent[]) : defaults.events,
      memberVideos: videos.length ? videos : defaults.membersOnly.videos,
      faqs: faqs.length ? faqs : defaults.faqs,
    };
  } catch {
    return {
      ...copyDefaults,
      classTypes: defaults.classTypes,
      instructors: defaults.instructors,
      schedule: defaults.schedule,
      events: defaults.events,
      memberVideos: defaults.membersOnly.videos,
      faqs: defaults.faqs,
    };
  }
});
