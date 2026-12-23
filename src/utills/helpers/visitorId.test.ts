import { describe, expect, it } from "vitest";
import { readOrCreateVisitorId, VISITOR_ID_KEY } from "./visitorId";

const memory = (initial: Record<string, string> = {}) => {
  const data = { ...initial };
  return {
    data,
    getItem: (key: string) => data[key] ?? null,
    setItem: (key: string, value: string) => {
      data[key] = value;
    },
  };
};
const ID = "123e4567-e89b-42d3-a456-426614174000";

describe("readOrCreateVisitorId", () => {
  it("makes and stores an id on the first call", () => {
    const storage = memory();
    expect(readOrCreateVisitorId(storage, () => ID)).toBe(ID);
    expect(storage.data[VISITOR_ID_KEY]).toBe(ID);
  });

  it("returns the stored id on later calls", () => {
    const storage = memory({ [VISITOR_ID_KEY]: ID });
    expect(readOrCreateVisitorId(storage, () => "other")).toBe(ID);
  });

  it("replaces a stored value that is not an id", () => {
    const storage = memory({ [VISITOR_ID_KEY]: "garbage" });
    expect(readOrCreateVisitorId(storage, () => ID)).toBe(ID);
    expect(storage.data[VISITOR_ID_KEY]).toBe(ID);
  });

  it("returns null when storage is blocked", () => {
    const blocked = {
      getItem: () => {
        throw new Error("blocked");
      },
      setItem: () => undefined,
    };
    expect(readOrCreateVisitorId(blocked, () => ID)).toBeNull();
  });
});
