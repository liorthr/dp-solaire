import { describe, expect, it } from "vitest";
import { YOUTUBE } from "./youtube";
import { GUIDES } from "./guides";

describe("vidéos YouTube", () => {
  it("identifiants, dates, descriptions et guides valides", () => {
    const ids = new Set(YOUTUBE.map((v) => v.id));
    expect(ids.size).toBe(YOUTUBE.length);
    for (const v of YOUTUBE) {
      expect(v.id).toMatch(/^[A-Za-z0-9_-]{11}$/);
      expect(v.uploadDate, v.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(v.title.length, v.id).toBeGreaterThan(5);
      expect(v.description.length, v.id).toBeGreaterThanOrEqual(50);
      expect(v.description.length, v.id).toBeLessThanOrEqual(300);
      if (v.guide) expect(GUIDES.some((g) => g.slug === v.guide), `${v.id} → ${v.guide}`).toBe(true);
    }
  });
});
