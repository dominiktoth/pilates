import { randomBytes } from "node:crypto";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

// A feltöltött képek a projekt gyökerében lévő uploads/ mappába kerülnek
// (nem a public-ba: azt a production szerver induláskor rögzíti), és az
// app/uploads/[...path] route szolgálja ki őket.
export const UPLOADS_DIR = path.join(process.cwd(), "uploads");

const ALLOWED = new Set([".jpg", ".jpeg", ".png", ".webp", ".gif", ".avif"]);
const MAX_BYTES = 15 * 1024 * 1024;

export async function saveUpload(file: File): Promise<string> {
  if (file.size === 0) throw new Error("Üres fájl.");
  if (file.size > MAX_BYTES) throw new Error("A kép legfeljebb 15 MB lehet.");

  const ext = path.extname(file.name).toLowerCase() || ".jpg";
  if (!ALLOWED.has(ext)) throw new Error("Csak képfájl tölthető fel.");

  const base = path
    .basename(file.name, path.extname(file.name))
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "kep";
  const name = `${base}-${randomBytes(4).toString("hex")}${ext}`;

  await mkdir(UPLOADS_DIR, { recursive: true });
  await writeFile(path.join(UPLOADS_DIR, name), Buffer.from(await file.arrayBuffer()));
  return `/uploads/${name}`;
}
