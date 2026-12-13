import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

const {
  formatRouteNumbers,
  routeGroupKeys,
  routeUpdates,
  routesByCategory,
  cityRouteGroups,
  cityCategories,
  hasHeavyRoutes,
  newestRouteDate,
  joinWithAnd,
} = await import("./cityRoutes");
type Route = Parameters<typeof routeGroupKeys>[0];

const route = (no: number, categories: string[], date = "2026-07-21"): Route => ({
  no,
  categories,
  image: `/images/city-routes/x/route-${no}.webp`,
  width: 1400,
  height: 990,
  source: { date, doc: "b-be" },
});

const B = ["B", "BE"];
const C = ["C", "C1", "D1", "D", "CE", "DE", "C1E", "D1E"];

describe("formatRouteNumbers", () => {
  it("joins runs of 3+ into a range, keeps pairs and singles", () => {
    expect(formatRouteNumbers([1, 2, 3, 6, 7, 8, 9, 10])).toBe("№1–№3, №6–№10");
    expect(formatRouteNumbers([4, 5, 11])).toBe("№4, №5, №11");
    expect(formatRouteNumbers([2])).toBe("№2");
  });

  it("sorts its input and handles an empty list", () => {
    expect(formatRouteNumbers([3, 1, 2])).toBe("№1–№3");
    expect(formatRouteNumbers([])).toBe("");
  });
});

describe("category groups", () => {
  const routes = [route(1, B), route(2, B), route(5, C)];

  it("puts a route in every group whose first category it carries", () => {
    expect(routeGroupKeys(routes[0])).toEqual(["b"]);
    expect(routeGroupKeys(routes[2])).toEqual(["c", "d", "e"]);
  });

  it("lists only groups the city has, in the agency's order", () => {
    expect(cityRouteGroups([route(1, B)]).map((g) => g.key)).toEqual(["b"]);
    expect(cityRouteGroups(routes).map((g) => g.key)).toEqual(["b", "c", "d", "e"]);
  });

  it("builds the routes-by-category rows without empty groups", () => {
    expect(routesByCategory([route(1, B), route(2, B), route(3, B)])).toEqual([{ label: "B, BE", numbers: "№1–№3" }]);
  });
});

describe("routeUpdates", () => {
  it("marks routes from the newest file only when the city mixes files", () => {
    const gori = [route(1, B, "2026-10-27"), route(2, B, "2026-10-27"), route(3, B), route(4, B)];
    const { oldest, newest, updated } = routeUpdates(gori);
    expect([oldest, newest]).toEqual(["2026-07-21", "2026-10-27"]);
    expect(updated.map((r) => r.no)).toEqual([1, 2]);
  });

  it("marks nothing when all maps come from one file", () => {
    expect(routeUpdates([route(1, B), route(2, B)]).updated).toEqual([]);
  });
});

describe("city facts for titles and intros", () => {
  it("lists the city's categories once, in the agency's order", () => {
    expect(cityCategories([route(5, ["C", "C1", "D1"]), route(1, B), route(2, B)])).toEqual(["B", "BE", "C", "C1", "D1"]);
    expect(cityCategories([route(1, B)])).toEqual(["B", "BE"]);
  });

  it("knows whether a city has truck / bus routes", () => {
    expect(hasHeavyRoutes([route(1, B)])).toBe(false);
    expect(hasHeavyRoutes([route(1, B), route(4, ["C", "C1", "D1"])])).toBe(true);
  });

  it("finds the newest map date", () => {
    expect(newestRouteDate([route(1, B), route(2, B, "2026-10-27")])).toBe("2026-10-27");
    expect(newestRouteDate([])).toBe("");
  });

  it("joins a list with the given word for 'and'", () => {
    expect(joinWithAnd(["B", "BE"], "და")).toBe("B და BE");
    expect(joinWithAnd(["B", "BE", "C"], "and")).toBe("B, BE and C");
    expect(joinWithAnd(["B"], "и")).toBe("B");
  });
});

describe("city notes", async () => {
  const { CITY_NOTES } = await import("@/data/cityRoutes/cityNotes");
  const official = (await import("@/data/cityRoutes/official.json")).default as Record<string, { no: number }[]>;

  it("every exam city has a note in ka, en and ru that names its last route", () => {
    for (const [city, routes] of Object.entries(official)) {
      const last = `№${Math.max(...routes.map((r) => r.no))}`;
      for (const locale of ["ka", "en", "ru"] as const) {
        expect(CITY_NOTES[city]?.[locale], `${city}/${locale}`).toContain(last);
      }
    }
  });
});

describe("route streets", async () => {
  const { ROUTE_STREETS, routeStreetLine } = await import("@/data/cityRoutes/routeStreets");
  const official = (await import("@/data/cityRoutes/official.json")).default as Record<
    string,
    { no: number; source: { date: string } }[]
  >;

  it("every street list belongs to a published route and was read from its current map", () => {
    for (const [city, routes] of Object.entries(ROUTE_STREETS)) {
      for (const [no, { mapDate }] of Object.entries(routes ?? {})) {
        const map = official[city]?.find((r) => r.no === Number(no));
        expect(map?.source.date, `${city} №${no}: re-read the streets from the new map`).toBe(mapDate);
      }
    }
  });

  it("joins the streets in driving order in the page's language", () => {
    expect(routeStreetLine("gori", 2, "ka")).toMatch(/^სუხიშვილის ქუჩა → თბილისის ქუჩა → .* → სუხიშვილის ქუჩა$/);
    expect(routeStreetLine("gori", 2, "en")).toMatch(/^Sukhishvili Street → Tbilisi Street → /);
    expect(routeStreetLine("gori", 2, "ru")).toMatch(/^улица Сухишвили → Тбилисская улица → /);
  });

  it("falls back to Georgian for an unknown locale and gives nothing for a route not read yet", () => {
    expect(routeStreetLine("gori", 1, "de")).toBe(routeStreetLine("gori", 1, "ka"));
    expect(routeStreetLine("gori", 99, "ka")).toBeUndefined();
    // Tbilisi has no city exam, so it never gets a list.
    expect(routeStreetLine("tbilisi", 1, "ka")).toBeUndefined();
  });
});
