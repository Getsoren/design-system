import { render } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import KanbanCard, { type KanbanCardProps } from "@/components/DataDisplay/Kanban/components/KanbanCard";

const renderCard = (props: Partial<KanbanCardProps["item"]> = {}, variant?: KanbanCardProps["variant"]) =>
  render(
    <KanbanCard
      item={{ id: "42", image: undefined, tag: "N° 42", title: "Excavator", ...props }}
      activeItemId=""
      gutterSize={0}
      variant={variant}
    />,
  );

describe("Test <KanbanCard/>", () => {
  it.each([
    { headerTitle: undefined, variant: "primary" as const },
    { headerTitle: undefined, variant: "secondary" as const },
    { headerTitle: "Site", variant: "secondary" as const },
  ])("puts the title's tag right after it, whatever the layout ($variant, $headerTitle)", ({ headerTitle, variant }) => {
    const { getByTestId, getAllByText } = renderCard({ headerTitle, titleTag: <span data-testid="driver" /> }, variant);

    expect(getAllByText("Excavator").at(-1)?.nextElementSibling).toContainElement(getByTestId("driver"));
  });

  it("shows the title alone without one", () => {
    const { getAllByText } = renderCard();

    expect(getAllByText("Excavator").at(-1)?.nextElementSibling).toBeNull();
  });
});
