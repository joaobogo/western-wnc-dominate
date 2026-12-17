import { readFileSync, readdirSync, statSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

/**
 * Regression guards for the 17 Dec 2026 site fix spec
 * (docs/site-fix-2026-12/SPEC.md, checklist in TRACKER.md).
 */

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((name) => {
    const p = join(dir, name);
    return statSync(p).isDirectory() ? walk(p) : p.endsWith(".tsx") ? [p] : [];
  });
}

describe("HL-01: one readable copy of the heading inside every <h1>", () => {
  it("no <h1> holds an sr-only copy or an aria-hidden copy of its own text", () => {
    const offenders: string[] = [];
    for (const file of walk("src")) {
      const src = readFileSync(file, "utf8");
      const re = /<(motion\.)?h1\b[\s\S]*?<\/(motion\.)?h1>/g;
      for (const m of src.matchAll(re)) {
        if (/className="sr-only"|aria-hidden="true"/.test(m[0].replace(/<(\w+)[^>]*\baria-hidden="true"[^>]*\/>/g, ""))) {
          offenders.push(file);
        }
      }
    }
    expect(offenders).toEqual([]);
  });
});
