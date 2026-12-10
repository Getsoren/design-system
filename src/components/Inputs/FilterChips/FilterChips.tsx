import { ChipProps, Stack } from "@mui/material";
import { ReactNode } from "react";
import ChipFilter from "@/components/Inputs/ChipFilter/ChipFilter";

export interface FilterChipOption {
  id: string;
  label: ReactNode;
  /**
   * The rows the value would keep: a value with none is offered disabled, unless chosen. Left out while it loads.
   */
  count?: number;
  /**
   * What leads the label: a logo, a picture, an icon, sized by the consumer
   */
  picture?: ReactNode;
}

export interface FilterChipsProps {
  /**
   * The values to filter on, in the order they are offered
   */
  options: FilterChipOption[];
  /**
   * The ids of the values chosen
   */
  value: string[];
  /**
   * Called with the id of the chip clicked: a click keeps the value, a second one lets it go
   */
  onToggle: (id: string) => void;
  size?: ChipProps["size"];
}

/**
 * A row of toggle chips filtering a list on the values it holds, each with its picture and its count. A single value
 * filters nothing, so the chips are offered only from two values, or once one is chosen. Renders the chips alone: the
 * parent lays them out (a `ScrollFadeRow`, a `Stack`).
 */
const FilterChips = ({ options, value, onToggle, size = "large" }: FilterChipsProps) => {
  if (options.length <= 1 && !value.length) {
    return null;
  }

  return options.map(({ id, label, count, picture }) => {
    const checked = value.includes(id);

    return (
      <ChipFilter
        key={id}
        size={size}
        label={
          picture ? (
            <Stack direction="row" spacing={0.75} alignItems="center" component="span">
              {picture}
              <span>{label}</span>
            </Stack>
          ) : (
            label
          )
        }
        count={count}
        checked={checked}
        // Nothing of this value left: the chip would only empty the list
        disabled={count === 0 && !checked}
        onCheckedChange={() => onToggle(id)}
      />
    );
  });
};

export default FilterChips;
