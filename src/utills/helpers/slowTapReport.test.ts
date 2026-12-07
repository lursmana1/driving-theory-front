import { describe, expect, it } from "vitest";
import { SLOW_TAP_MS, slowTapEventData, tapTargetLabel } from "./slowTapReport";

const attribution = {
  interactionTarget: "ticket button",
  inputDelay: 161.4,
  processingDuration: 11.2,
  presentationDelay: 36.6,
  loadState: "dom-content-loaded",
};

describe("slowTapEventData", () => {
  it("sends nothing for a tap at or under the limit", () => {
    expect(slowTapEventData({ value: SLOW_TAP_MS, attribution })).toBeNull();
    expect(slowTapEventData({ value: 72, attribution })).toBeNull();
  });

  it("rounds the parts of a slow tap", () => {
    expect(slowTapEventData({ value: 208.3, attribution })).toEqual({
      ms: 208,
      wait: 161,
      handler: 11,
      paint: 37,
      load: "dom-content-loaded",
      target: "ticket button",
    });
  });

  it("names a target that left the page", () => {
    const data = slowTapEventData({
      value: 300,
      attribution: { ...attribution, interactionTarget: "" },
    });
    expect(data?.target).toBe("unknown");
  });
});

/** A fake element: `areas` are the selectors its ancestors match, `control` the interactive parent (or itself). */
type FakeElement = Parameters<typeof tapTargetLabel>[0];

function fakeElement(
  tagName: string,
  areas: string[],
  label: string | null = null,
  control?: FakeElement,
): FakeElement {
  const element: FakeElement = {
    tagName,
    getAttribute: (name: string) => (name === "aria-label" ? label : null),
    closest: (selector: string) => {
      if (selector.startsWith("button")) return control ?? element;
      return areas.includes(selector) ? element : null;
    },
  };
  return element;
}

describe("tapTargetLabel", () => {
  it("names the area and the control", () => {
    expect(tapTargetLabel(fakeElement("BUTTON", ['[id^="ticket-"]']))).toBe(
      "ticket button",
    );
    expect(tapTargetLabel(fakeElement("A", ["header"]))).toBe("header a");
    expect(tapTargetLabel(fakeElement("DIV", []))).toBe("page div");
  });

  it("adds the screen-reader label", () => {
    expect(tapTargetLabel(fakeElement("BUTTON", ["nav"], "Next page"))).toBe(
      "nav button: Next page",
    );
  });

  it("uses the interactive parent of a tapped text span", () => {
    const button = fakeElement("BUTTON", ['[id^="ticket-"]'], "Share");
    expect(tapTargetLabel(fakeElement("SPAN", [], null, button))).toBe(
      "ticket button: Share",
    );
  });
});
