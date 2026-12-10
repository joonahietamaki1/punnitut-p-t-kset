// @vitest-environment jsdom
import { beforeEach, describe, expect, it } from "vitest";

import { loadDecisions } from "@/lib/decisions";

const KEY = "paatospaivakirja.decisions";

const valid = {
  id: "a",
  title: "Muutto",
  options: ["Jää", "Lähde"],
  chosen: "Lähde",
  reason: "Uusi työpaikka",
  date: "2026-12-09",
  createdAt: 1,
};

describe("loadDecisions", () => {
  beforeEach(() => localStorage.clear());

  it("returns an empty list when storage holds invalid JSON", () => {
    localStorage.setItem(KEY, "abc");
    expect(loadDecisions()).toEqual([]);
  });

  it("drops malformed items but keeps valid ones", () => {
    localStorage.setItem(KEY, JSON.stringify([{}, valid, 42, null]));
    expect(loadDecisions()).toEqual([valid]);
  });
});
