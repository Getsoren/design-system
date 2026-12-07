import { describe, expect, it } from "vitest";
import { groupBottomLinks } from "@/components/Navigation/NavigationMenu/utils/groupBottomLinks/groupBottomLinks";

const labelsOf = (links: { label?: unknown }[]) => links.map(({ label }) => label);

describe("groupBottomLinks", () => {
  it("groups the highlighted links that follow each other, and the plain ones between them", () => {
    const groups = groupBottomLinks([
      { highlighted: true, label: "Event" },
      { highlighted: true, label: "Document" },
      { label: "Help" },
      { label: "Settings" },
      { highlighted: true, label: "Invite" },
    ]);

    expect(groups.map(({ isHighlighted, links }) => [isHighlighted, labelsOf(links)])).toEqual([
      [true, ["Event", "Document"]],
      [false, ["Help", "Settings"]],
      [true, ["Invite"]],
    ]);
  });

  it("keeps a single highlighted link in a group of its own", () => {
    expect(groupBottomLinks([{ highlighted: true, label: "Document" }])).toEqual([
      { isHighlighted: true, links: [{ highlighted: true, label: "Document" }] },
    ]);
  });

  it("gives no group without links", () => {
    expect(groupBottomLinks([])).toEqual([]);
  });
});
