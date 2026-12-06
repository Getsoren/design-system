import { describe, expect, it } from "vitest";
import groupBottomLinks from "@/components/Navigation/NavigationMenu/utils/groupBottomLinks";

describe("groupBottomLinks", () => {
  it("puts the highlighted links that follow each other in one group", () => {
    const groups = groupBottomLinks([
      { highlighted: true, label: "Event" },
      { highlighted: true, label: "Document" },
      { label: "Help" },
      { highlighted: true, label: "Invite" },
    ]);

    expect(groups.map(({ highlighted, links }) => [highlighted, links.map(({ label }) => label)])).toEqual([
      [true, ["Event", "Document"]],
      [false, ["Help"]],
      [true, ["Invite"]],
    ]);
  });

  it("gives no group without links", () => {
    expect(groupBottomLinks([])).toEqual([]);
  });
});
