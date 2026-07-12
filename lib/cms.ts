import { cache } from "react";
import { prisma } from "@/lib/prisma";
import * as defaults from "@/lib/content";
import type {
  ClassType,
  Instructor,
  ScheduleDay,
  StudioEvent,
  MemberVideo,
  Testimonial,
  Faq,
} from "@/lib/content";

export type SiteCopy = {
  hero: typeof defaults.hero;
  about: typeof defaults.about;
  whyUs: typeof defaults.whyUs;
  membership: Omit<typeof defaults.membership, "includes">;
  membersOnly: Omit<typeof defaults.membersOnly, "videos">;
  booking: typeof defaults.booking;
  contact: typeof defaults.contact;
  footer: typeof defaults.footer;
  mantra: string[];
};

export type Cms = SiteCopy & {
  classTypes: ClassType[];
  instructors: Instructor[];
  schedule: ScheduleDay[];
  events: StudioEvent[];
  membershipIncludes: { title: string; body: string }[];
  memberVideos: MemberVideo[];
  testimonials: Testimonial[];
  faqs: Faq[];
};

export const DAYS = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
] as const;

const copyDefaults: SiteCopy = {
  hero: defaults.hero,
  about: defaults.about,
  whyUs: defaults.whyUs,
  membership: {
    eyebrow: defaults.membership.eyebrow,
    headline: defaults.membership.headline,
    priceNote: defaults.membership.priceNote,
    price: defaults.membership.price,
    cta: defaults.membership.cta,
  },
  membersOnly: {
    eyebrow: defaults.membersOnly.eyebrow,
    headline: defaults.membersOnly.headline,
    body: defaults.membersOnly.body,
    cta: defaults.membersOnly.cta,
  },
  booking: defaults.booking,
  contact: defaults.contact,
  footer: defaults.footer,
  mantra: defaults.mantra,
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

// Single request-cached read of everything the homepage needs.
// Falls back to the seed content while the database is empty/unreachable,
// so the site renders in every environment.
export const getCms = cache(async (): Promise<Cms> => {
  try {
    const [settings, classTypes, instructors, sessions, events, includes, videos, testimonials, faqs] =
      await Promise.all([
        prisma.setting.findMany(),
        prisma.classType.findMany({ orderBy: { order: "asc" } }),
        prisma.instructor.findMany({ orderBy: { order: "asc" } }),
        prisma.scheduleSession.findMany({ orderBy: [{ order: "asc" }, { time: "asc" }] }),
        prisma.studioEvent.findMany({ orderBy: { order: "asc" } }),
        prisma.membershipItem.findMany({ orderBy: { order: "asc" } }),
        prisma.memberVideo.findMany({ orderBy: { order: "asc" } }),
        prisma.testimonial.findMany({ orderBy: { order: "asc" } }),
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
      membershipIncludes: includes.length ? includes : defaults.membership.includes,
      memberVideos: videos.length ? videos : defaults.membersOnly.videos,
      testimonials: testimonials.length ? testimonials : defaults.testimonials,
      faqs: faqs.length ? faqs : defaults.faqs,
    };
  } catch {
    return {
      ...copyDefaults,
      classTypes: defaults.classTypes,
      instructors: defaults.instructors,
      schedule: defaults.schedule,
      events: defaults.events,
      membershipIncludes: defaults.membership.includes,
      memberVideos: defaults.membersOnly.videos,
      testimonials: defaults.testimonials,
      faqs: defaults.faqs,
    };
  }
});
