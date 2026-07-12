"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { createAdminSession, destroyAdminSession } from "@/lib/auth";
import { saveUpload } from "@/lib/uploads";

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

// Feltöltött fájl mentése, ha érkezett; különben a meglévő érték marad.
async function imageFrom(formData: FormData, key: string) {
  const file = formData.get(`${key}File`);
  if (file instanceof File && file.size > 0) {
    return await saveUpload(file);
  }
  return str(formData, key);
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
        posterImage: await imageFrom(formData, "posterImage"),
        videoSrc: str(formData, "videoSrc", "/videos/hero-wide.mp4"),
        primaryCta: { label: "Órafoglalás", href: "/#kapcsolat" },
        secondaryCta: { label: "Óráink", href: "/#orak" },
      },
    },
  });
  done("/admin/settings");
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
      image: await imageFrom(formData, "image"),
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
      image: await imageFrom(formData, "image"),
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
      image: await imageFrom(formData, "image"),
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
      image: await imageFrom(formData, "image"),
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
      image: (await imageFrom(formData, "image")) || null,
      featured: formData.get("featured") === "on",
      membersOnly: formData.get("membersOnly") === "on",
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
      image: (await imageFrom(formData, "image")) || null,
      featured: formData.get("featured") === "on",
      membersOnly: formData.get("membersOnly") === "on",
      order: int(formData, "order"),
    },
  });
  done("/admin/events");
}

export async function deleteEvent(formData: FormData) {
  await prisma.studioEvent.delete({ where: { id: str(formData, "id") } });
  done("/admin/events");
}




// ── Member videos ────────────────────────────────────────────────

export async function createMemberVideo(formData: FormData) {
  await prisma.memberVideo.create({
    data: {
      title: str(formData, "title"),
      duration: str(formData, "duration"),
      image: await imageFrom(formData, "image"),
      videoUrl: str(formData, "videoUrl"),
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
      image: await imageFrom(formData, "image"),
      videoUrl: str(formData, "videoUrl"),
      order: int(formData, "order"),
    },
  });
  done("/admin/videos");
}

export async function deleteMemberVideo(formData: FormData) {
  await prisma.memberVideo.delete({ where: { id: str(formData, "id") } });
  done("/admin/videos");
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


// ── Regisztrációk (tagság manuális adása) ────────────────────────

export async function toggleMembership(formData: FormData) {
  const id = str(formData, "id");
  const user = await prisma.user.findUnique({ where: { id } });
  if (user) {
    await prisma.user.update({
      where: { id },
      data: { isMember: !user.isMember },
    });
  }
  revalidatePath("/admin/tagok");
  revalidatePath("/tagsag");
}

export async function deleteMemberUser(formData: FormData) {
  await prisma.user.delete({ where: { id: str(formData, "id") } });
  revalidatePath("/admin/tagok");
}

// Motibro foglalás-import: a feltöltött exportban (egy sor = egy
// foglalás) e-mailenként megszámoljuk a foglalásokat, hozzáadjuk a
// vendég eddigi számlálójához, és a küszöböt elérők tagságot kapnak.
export async function importMembersFromMotibro(formData: FormData) {
  let text = str(formData, "emails");
  const file = formData.get("csvFile");
  if (file instanceof File && file.size > 0) {
    text += "\n" + (await file.text());
  }

  const threshold = Math.max(int(formData, "threshold", 8), 1);
  await prisma.setting.upsert({
    where: { key: "tagsagKuszob" },
    create: { key: "tagsagKuszob", value: threshold },
    update: { value: threshold },
  });

  const found = text.match(/[\w.+-]+@[\w-]+\.[\w.-]+/g) ?? [];
  if (found.length === 0) {
    redirect("/admin/tagok?imp=ures");
  }

  // e-mailenkénti előfordulás = foglalások száma ebben az exportban
  const counts = new Map<string, number>();
  for (const raw of found) {
    const e = raw.toLowerCase();
    counts.set(e, (counts.get(e) ?? 0) + 1);
  }

  const users = await prisma.user.findMany({
    where: { email: { in: Array.from(counts.keys()) } },
  });

  let granted = 0;
  for (const u of users) {
    const total = u.motibroBookings + (counts.get(u.email) ?? 0);
    const becomesMember = !u.isMember && total >= threshold;
    if (becomesMember) granted += 1;
    await prisma.user.update({
      where: { id: u.id },
      data: {
        motibroBookings: total,
        ...(becomesMember ? { isMember: true } : {}),
      },
    });
  }

  const registered = new Set(users.map((u) => u.email));
  const missing = Array.from(counts.keys()).filter((e) => !registered.has(e));

  revalidatePath("/admin/tagok");
  revalidatePath("/tagsag");
  const q = new URLSearchParams({
    imp: "ok",
    uj: String(granted),
    frissitve: String(users.length),
    nincs: missing.slice(0, 10).join(","),
    tobbinincs: String(Math.max(missing.length - 10, 0)),
  });
  redirect(`/admin/tagok?${q.toString()}`);
}

// Foglalásszám kézi javítása (pl. véletlen dupla import után)
export async function updateBookingCount(formData: FormData) {
  const id = str(formData, "id");
  const count = Math.max(int(formData, "count", 0), 0);
  const setting = await prisma.setting.findUnique({ where: { key: "tagsagKuszob" } });
  const threshold = typeof setting?.value === "number" ? setting.value : 8;
  const user = await prisma.user.findUnique({ where: { id } });
  if (user) {
    await prisma.user.update({
      where: { id },
      data: {
        motibroBookings: count,
        ...(!user.isMember && count >= threshold ? { isMember: true } : {}),
      },
    });
  }
  revalidatePath("/admin/tagok");
}
