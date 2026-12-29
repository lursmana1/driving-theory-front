import { describe, expect, it } from "vitest";
import { dueMistakes, userDisplayName } from "./account";

const user = { id: 1, email: "nino@example.com" };

describe("userDisplayName", () => {
  it("is the whole name, else the e-mail", () => {
    expect(userDisplayName({ ...user, name: "ნინო", surname: "დოლიძე" })).toBe(
      "ნინო დოლიძე",
    );
    expect(userDisplayName({ ...user, name: "ნინო" })).toBe("ნინო");
    expect(userDisplayName(user)).toBe("nino@example.com");
  });
});

describe("dueMistakes", () => {
  it("finds the first category with something to repeat", () => {
    const trainer = [
      { categoryId: 1, dueNow: 0 },
      { categoryId: 3, dueNow: 12 },
    ];
    expect(dueMistakes({ ...user, trainer })).toEqual(trainer[1]);
  });

  it("is null when nothing waits or nobody is logged in", () => {
    expect(
      dueMistakes({ ...user, trainer: [{ categoryId: 1, dueNow: 0 }] }),
    ).toBeNull();
    expect(dueMistakes(user)).toBeNull();
    expect(dueMistakes(null)).toBeNull();
  });
});
