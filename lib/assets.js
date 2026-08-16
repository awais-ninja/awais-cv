import { existsSync } from "node:fs";
import { join } from "node:path";

export function hasCvPdf() {
  return existsSync(join(process.cwd(), "public", "Awais-Ahmad-CV.pdf"));
}

export function hasProfileImage() {
  return existsSync(join(process.cwd(), "public", "images", "profile.jpg"));
}
