import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import subjects from "@/data/subjects.json";
import { subjectSign } from "./subjectSigns";

describe("subjectSign", () => {
  it("points at a picture that exists", () => {
    for (const { id } of subjects) {
      const src = subjectSign(id);
      if (src) expect(existsSync(join("public", src)), src).toBe(true);
    }
  });

  it("has no sign only for the subjects where none fits", () => {
    const missing = subjects.map((s) => s.id).filter((id) => !subjectSign(id));
    expect(missing).toEqual([2, 11, 12, 13, 25, 32]);
  });
});
