import { describe, expect, it } from "vitest";

import { filterByTitle, parseOptions, sortNewestFirst, type Decision } from "@/lib/decisions";

function decision(title: string, date: string, createdAt = 0): Decision {
  return { id: title, title, options: [], chosen: "", reason: "", date, createdAt };
}

describe("decisions", () => {
  it("lists newest decisions first", () => {
    const sorted = sortNewestFirst([
      decision("vanha", "2026-01-01"),
      decision("uusin", "2026-12-09", 2),
      decision("samana päivänä aiemmin", "2026-12-09", 1),
    ]);
    expect(sorted.map((d) => d.title)).toEqual(["uusin", "samana päivänä aiemmin", "vanha"]);
  });

  it("filters by title, ignoring case", () => {
    const list = [decision("Uusi työpaikka", "2026-01-01"), decision("Muutto", "2026-01-02")];
    expect(filterByTitle(list, "TYÖ").map((d) => d.title)).toEqual(["Uusi työpaikka"]);
    expect(filterByTitle(list, "  ")).toHaveLength(2);
  });

  it("reads one option per line", () => {
    expect(parseOptions("Jää\n\n  Lähde  \n")).toEqual(["Jää", "Lähde"]);
  });
});
