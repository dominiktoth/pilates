"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import {
  createMemberSession,
  destroyMemberSession,
  hashPassword,
  verifyPassword,
} from "@/lib/auth";

function str(formData: FormData, key: string) {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim() : "";
}

export async function registerMember(formData: FormData) {
  const name = str(formData, "name");
  const email = str(formData, "email").toLowerCase();
  const password = str(formData, "password");

  if (!name || !email || password.length < 8) {
    redirect("/regisztracio?hiba=adatok");
  }

  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    redirect("/regisztracio?hiba=letezik");
  }

  const user = await prisma.user.create({
    data: { name, email, passwordHash: hashPassword(password) },
  });

  await createMemberSession(user.id);
  redirect("/tagsag");
}

export async function loginMember(formData: FormData) {
  const email = str(formData, "email").toLowerCase();
  const password = str(formData, "password");

  const user = email
    ? await prisma.user.findUnique({ where: { email } })
    : null;

  if (!user || !verifyPassword(password, user.passwordHash)) {
    redirect("/belepes?hiba=1");
  }

  await createMemberSession(user.id);
  redirect("/tagsag");
}

export async function logoutMember() {
  await destroyMemberSession();
  redirect("/");
}

// ── Esemény-jelentkezés (csak tagoknak) ──────────────────────────

import { getMemberUserId } from "@/lib/auth";
import { revalidatePath } from "next/cache";

async function requireMember() {
  const userId = await getMemberUserId();
  if (!userId) redirect("/belepes");
  const user = await prisma.user.findUnique({ where: { id: userId } });
  if (!user?.isMember) redirect("/tagsag");
  return user;
}

export async function signupForEvent(formData: FormData) {
  const user = await requireMember();
  const eventId = str(formData, "eventId");
  const event = await prisma.studioEvent.findUnique({ where: { id: eventId } });
  if (!event) redirect("/#esemenyek");

  await prisma.eventSignup.upsert({
    where: { eventId_userId: { eventId, userId: user.id } },
    create: { eventId, userId: user.id },
    update: {},
  });
  revalidatePath(`/esemenyek/${event.slug}`);
  redirect(`/esemenyek/${event.slug}?jelentkezes=ok`);
}

export async function cancelEventSignup(formData: FormData) {
  const user = await requireMember();
  const eventId = str(formData, "eventId");
  const event = await prisma.studioEvent.findUnique({ where: { id: eventId } });
  if (!event) redirect("/#esemenyek");

  await prisma.eventSignup.deleteMany({
    where: { eventId, userId: user.id },
  });
  revalidatePath(`/esemenyek/${event.slug}`);
  redirect(`/esemenyek/${event.slug}`);
}
