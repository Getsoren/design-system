import { Box, BoxProps } from "@mui/material";
import { WheelEvent } from "react";
import useScrollFadeMask from "@/hooks/useScrollFadeMask/useScrollFadeMask";

export interface ScrollFadeRowProps extends Omit<BoxProps, "ref" | "onScroll" | "onWheel"> {
  /**
   * The space between the items, in theme spacing units
   */
  gap?: number;
}

/**
 * Scrolls the row sideways under a vertical wheel: a mouse without a horizontal wheel reaches its hidden items
 */
const scrollSideways = ({ currentTarget, deltaX, deltaY }: WheelEvent<HTMLDivElement>) => {
  if (Math.abs(deltaY) > Math.abs(deltaX)) {
    currentTarget.scrollBy({ left: deltaY });
  }
};

/**
 * A row of items kept on one line (filter chips, tags): scrolled sideways, the wheel included, without a scrollbar, and
 * faded at the edges that still hide items
 */
const ScrollFadeRow = ({ children, sx, gap = 1, ...props }: ScrollFadeRowProps) => {
  const { maskImage, onScroll, ref } = useScrollFadeMask();

  return (
    <Box
      {...props}
      ref={ref}
      onScroll={onScroll}
      onWheel={scrollSideways}
      sx={[
        {
          "&::-webkit-scrollbar": { display: "none" },
          display: "flex",
          flexShrink: 0,
          gap,
          maskImage,
          overflowX: "auto",
          scrollbarWidth: "none",
          WebkitMaskImage: maskImage,
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
    >
      {children}
    </Box>
  );
};

export default ScrollFadeRow;
