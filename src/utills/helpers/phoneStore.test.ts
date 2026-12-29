import { afterEach, describe, expect, it, vi } from "vitest";
import { createPhoneStore } from "./phoneStore";

const KEY = "test.phoneStore";
const toNumber = (raw: string | null) => Number(raw ?? 0);

/** The tests run without a browser: a stand-in for the phone's storage. */
function stubPhone(kept: Record<string, string>) {
  vi.stubGlobal("localStorage", {
    getItem: (key: string) => kept[key] ?? null,
    setItem: (key: string, text: string) => {
      kept[key] = text;
    },
  });
  return kept;
}

describe("createPhoneStore", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("reads what was kept, saves a change and tells the screens", () => {
    const kept = stubPhone({ [KEY]: "3" });
    const store = createPhoneStore(KEY, toNumber);
    const onChange = vi.fn();
    const stop = store.subscribe(onChange);
    expect(store.read()).toBe(3);

    store.save(4);
    expect(store.read()).toBe(4);
    expect(kept[KEY]).toBe("4");
    expect(onChange).toHaveBeenCalledTimes(1);

    stop();
    store.save(5);
    expect(onChange).toHaveBeenCalledTimes(1);
  });

  it("works in memory when the phone refuses to store", () => {
    const refuse = () => {
      throw new Error("blocked");
    };
    vi.stubGlobal("localStorage", { getItem: refuse, setItem: refuse });
    const store = createPhoneStore(KEY, toNumber);
    expect(store.read()).toBe(0);
    store.save(7);
    expect(store.read()).toBe(7);
  });
});
