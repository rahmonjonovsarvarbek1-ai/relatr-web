import fs from "node:fs";
import path from "node:path";

/**
 * Server-only helper: does a file exist in /public?
 * Lets components fall back gracefully until you add the real PNG images.
 * Usage: hasPublicFile("images/og-image.png")
 */
export function hasPublicFile(relativePath: string): boolean {
  try {
    return fs.existsSync(path.join(process.cwd(), "public", relativePath));
  } catch {
    return false;
  }
}
