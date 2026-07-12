"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { createAdminSession, destroyAdminSession } from "@/lib/auth";

// ── Auth ─────────────────────────────────────────────────────────

export async function login(formData: FormData) {
  const password = formData.get("password");
  if (!process.env.ADMIN_PASSWORD || password !== process.env.ADMIN_PASSWORD) {
    redirect("/admin/login?error=1");
  }
  await createAdminSession();
  redirect("/admin");
}

export async function logout() {
  await destroyAdminSession();
  redirect("/admin/login");
}

// ── Shared helpers ───────────────────────────────────────────────

function str(formData: FormData, key: string, fallback = "") {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim() : fallback;
}

function int(formData: FormData, key: string, fallback = 0) {
  const n = parseInt(str(formData, key), 10);
  return Number.isFinite(n) ? n : fallback;
}

function done(path: string) {
  revalidatePath("/");
  revalidatePath(path);
}

// ── Settings (hero, membership meta, contact, ...) ───────────────

export async function saveHero(formData: FormData) {
  const existing = await prisma.setting.findUnique({ where: { key: "hero" } });
  const current = (existing?.value ?? {}) as Record<string, unknown>;
  await prisma.setting.upsert({
    where: { key: "hero" },
    create: { key: "hero", value: {} },
    update: {
      value: {
        ...current,
        headline: str(formData, "headline"),
        headlineItalic: str(formData, "headlineItalic"),
        subtext: str(formData, "subtext"),
        posterImage: str(formData, "posterImage"),
        videoSrc: str(formData, "videoSrc", "/videos/hero.mp4"),
        primaryCta: { label: "Book a Class", href: "#booking" },
        secondaryCta: { label: "Explore Membership", href: "#membership" },
      },
    },
  });
  done("/admin/settings");
}

export async function saveMembershipMeta(formData: FormData) {
  await prisma.setting.upsert({
    where: { key: "membership" },
    create: { key: "membership", value: {} },
    update: {
      value: {
        eyebrow: "Membership",
        headline: str(formData, "headline"),
        price: str(formData, "price"),
        priceNote: str(formData, "priceNote"),
        cta: { label: "Explore Membership", href: "#contact" },
      },
    },
  });
  done("/admin/membership");
}

// ── Schedule ─────────────────────────────────────────────────────

export async function createSession(formData: FormData) {
  await prisma.scheduleSession.create({
    data: {
      day: str(formData, "day"),
      time: str(formData, "time"),
      className: str(formData, "className"),
      instructorName: str(formData, "instructorName"),
      spots: int(formData, "spots", 8),
      order: int(formData, "order"),
    },
  });
  done("/admin/schedule");
}

export async function updateSession(formData: FormData) {
  await prisma.scheduleSession.update({
    where: { id: str(formData, "id") },
    data: {
      day: str(formData, "day"),
      time: str(formData, "time"),
      className: str(formData, "className"),
      instructorName: str(formData, "instructorName"),
      spots: int(formData, "spots", 8),
    },
  });
  done("/admin/schedule");
}

export async function deleteSession(formData: FormData) {
  await prisma.scheduleSession.delete({ where: { id: str(formData, "id") } });
  done("/admin/schedule");
}

// ── Class types ──────────────────────────────────────────────────

export async function createClassType(formData: FormData) {
  const name = str(formData, "name");
  await prisma.classType.create({
    data: {
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      name,
      description: str(formData, "description"),
      duration: str(formData, "duration"),
      level: str(formData, "level"),
      image: str(formData, "image"),
      order: int(formData, "order"),
    },
  });
  done("/admin/classes");
}

export async function updateClassType(formData: FormData) {
  await prisma.classType.update({
    where: { id: str(formData, "id") },
    data: {
      name: str(formData, "name"),
      description: str(formData, "description"),
      duration: str(formData, "duration"),
      level: str(formData, "level"),
      image: str(formData, "image"),
      order: int(formData, "order"),
    },
  });
  done("/admin/classes");
}

export async function deleteClassType(formData: FormData) {
  await prisma.classType.delete({ where: { id: str(formData, "id") } });
  done("/admin/classes");
}

// ── Instructors ──────────────────────────────────────────────────

export async function createInstructor(formData: FormData) {
  const name = str(formData, "name");
  await prisma.instructor.create({
    data: {
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      name,
      focus: str(formData, "focus"),
      bio: str(formData, "bio"),
      image: str(formData, "image"),
      order: int(formData, "order"),
    },
  });
  done("/admin/instructors");
}

export async function updateInstructor(formData: FormData) {
  await prisma.instructor.update({
    where: { id: str(formData, "id") },
    data: {
      name: str(formData, "name"),
      focus: str(formData, "focus"),
      bio: str(formData, "bio"),
      image: str(formData, "image"),
      order: int(formData, "order"),
    },
  });
  done("/admin/instructors");
}

export async function deleteInstructor(formData: FormData) {
  await prisma.instructor.delete({ where: { id: str(formData, "id") } });
  done("/admin/instructors");
}

// ── Events ───────────────────────────────────────────────────────

export async function createEvent(formData: FormData) {
  const title = str(formData, "title");
  await prisma.studioEvent.create({
    data: {
      slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""),
      kind: str(formData, "kind"),
      date: str(formData, "date"),
      title,
      description: str(formData, "description"),
      image: str(formData, "image") || null,
      featured: formData.get("featured") === "on",
      order: int(formData, "order"),
    },
  });
  done("/admin/events");
}

export async function updateEvent(formData: FormData) {
  await prisma.studioEvent.update({
    where: { id: str(formData, "id") },
    data: {
      kind: str(formData, "kind"),
      date: str(formData, "date"),
      title: str(formData, "title"),
      description: str(formData, "description"),
      image: str(formData, "image") || null,
      featured: formData.get("featured") === "on",
      order: int(formData, "order"),
    },
  });
  done("/admin/events");
}

export async function deleteEvent(formData: FormData) {
  await prisma.studioEvent.delete({ where: { id: str(formData, "id") } });
  done("/admin/events");
}

// ── Membership items ─────────────────────────────────────────────

export async function createMembershipItem(formData: FormData) {
  await prisma.membershipItem.create({
    data: {
      title: str(formData, "title"),
      body: str(formData, "body"),
      order: int(formData, "order"),
    },
  });
  done("/admin/membership");
}

export async function updateMembershipItem(formData: FormData) {
  await prisma.membershipItem.update({
    where: { id: str(formData, "id") },
    data: {
      title: str(formData, "title"),
      body: str(formData, "body"),
      order: int(formData, "order"),
    },
  });
  done("/admin/membership");
}

export async function deleteMembershipItem(formData: FormData) {
  await prisma.membershipItem.delete({ where: { id: str(formData, "id") } });
  done("/admin/membership");
}

// ── Member videos ────────────────────────────────────────────────

export async function createMemberVideo(formData: FormData) {
  await prisma.memberVideo.create({
    data: {
      title: str(formData, "title"),
      duration: str(formData, "duration"),
      image: str(formData, "image"),
      order: int(formData, "order"),
    },
  });
  done("/admin/videos");
}

export async function updateMemberVideo(formData: FormData) {
  await prisma.memberVideo.update({
    where: { id: str(formData, "id") },
    data: {
      title: str(formData, "title"),
      duration: str(formData, "duration"),
      image: str(formData, "image"),
      order: int(formData, "order"),
    },
  });
  done("/admin/videos");
}

export async function deleteMemberVideo(formData: FormData) {
  await prisma.memberVideo.delete({ where: { id: str(formData, "id") } });
  done("/admin/videos");
}

// ── Testimonials ─────────────────────────────────────────────────

export async function createTestimonial(formData: FormData) {
  await prisma.testimonial.create({
    data: {
      quote: str(formData, "quote"),
      name: str(formData, "name"),
      detail: str(formData, "detail"),
      order: int(formData, "order"),
    },
  });
  done("/admin/testimonials");
}

export async function updateTestimonial(formData: FormData) {
  await prisma.testimonial.update({
    where: { id: str(formData, "id") },
    data: {
      quote: str(formData, "quote"),
      name: str(formData, "name"),
      detail: str(formData, "detail"),
      order: int(formData, "order"),
    },
  });
  done("/admin/testimonials");
}

export async function deleteTestimonial(formData: FormData) {
  await prisma.testimonial.delete({ where: { id: str(formData, "id") } });
  done("/admin/testimonials");
}

// ── FAQ ──────────────────────────────────────────────────────────

export async function createFaq(formData: FormData) {
  await prisma.faq.create({
    data: {
      question: str(formData, "question"),
      answer: str(formData, "answer"),
      order: int(formData, "order"),
    },
  });
  done("/admin/faq");
}

export async function updateFaq(formData: FormData) {
  await prisma.faq.update({
    where: { id: str(formData, "id") },
    data: {
      question: str(formData, "question"),
      answer: str(formData, "answer"),
      order: int(formData, "order"),
    },
  });
  done("/admin/faq");
}

export async function deleteFaq(formData: FormData) {
  await prisma.faq.delete({ where: { id: str(formData, "id") } });
  done("/admin/faq");
}
