import { Box, Avatar as MuiAvatar, AvatarProps as MuiAvatarProps, SxProps, Theme } from "@mui/material";
import { OverridableComponent } from "@mui/material/OverridableComponent";
import { ElementType, forwardRef } from "react";
import pxToRem from "@/utils/pxToRem";

export type AvatarProps<C extends ElementType = "div"> = {
  secondarySrc?: string;
  secondaryAvatarProps?: Omit<MuiAvatarProps, "src">;
  showSecondaryAvatar?: boolean;
  size?: "xSmall" | "small" | "medium" | "large";
} & Omit<MuiAvatarProps<C>, keyof OverridableComponent<any>>;

const SIZES = {
  large: {
    primary: 40,
    secondary: 32,
  },
  medium: {
    primary: 32,
    secondary: 24,
  },
  small: {
    primary: 24,
    secondary: 16,
  },
  xSmall: {
    primary: 16,
    secondary: 10,
  },
} as const;

/**
 * The initials' size where the theme's does not fit the disc
 */
const FONT_SIZES: Partial<Record<NonNullable<AvatarProps["size"]>, string>> = {
  xSmall: pxToRem(9),
};

/**
 * What centres the initials on the disc where the font's rounding does not. At 9px, Chrome rounds the font's ascent
 * and descent to whole pixels, which lifts the letters about 0.7px above the centre: a pixel at the top brings them
 * back. Only on initials: an image or an icon is centred already.
 */
const INITIALS_OFFSETS: Partial<Record<NonNullable<AvatarProps["size"]>, string>> = {
  xSmall: "1px",
};

/**
 * The primary disc's size, and its initials' size and offset when the theme's do not fit
 */
const getSizeSx = (size: AvatarProps["size"], hasInitials: boolean) =>
  size && {
    fontSize: FONT_SIZES[size],
    height: SIZES[size].primary,
    paddingTop: hasInitials ? INITIALS_OFFSETS[size] : undefined,
    width: SIZES[size].primary,
  };

type SizeValue = number | string;

const isValidSx = (sx: SxProps<Theme> | undefined): sx is { height?: SizeValue; width?: SizeValue } =>
  sx !== undefined && typeof sx === "object" && !Array.isArray(sx);

const parseSize = (value: SizeValue | undefined): number => {
  if (value === undefined) {
    return SIZES.medium.primary;
  }

  if (typeof value === "number") {
    return value;
  }

  const numericValue = parseFloat(value);
  return Number.isNaN(numericValue) ? SIZES.medium.primary : numericValue;
};

const SECONDARY_RATIO = SIZES.medium.secondary / SIZES.medium.primary;

const getSecondarySize = (sx?: SxProps<Theme>, size?: AvatarProps<any>["size"]) => {
  if (size) {
    return {
      height: SIZES[size].secondary,
      width: SIZES[size].secondary,
    };
  }

  if (isValidSx(sx)) {
    const { height, width } = sx;

    return {
      height: Math.max(Math.round(parseSize(height) * SECONDARY_RATIO), SIZES.small.secondary),
      width: Math.max(Math.round(parseSize(width) * SECONDARY_RATIO), SIZES.small.secondary),
    };
  }

  return {
    height: SIZES.medium.secondary,
    width: SIZES.medium.secondary,
  };
};

const Avatar = forwardRef(
  <C extends ElementType = "div">(
    { secondarySrc, secondaryAvatarProps, showSecondaryAvatar, size, sx, ...props }: AvatarProps<C>,
    ref: MuiAvatarProps["ref"],
  ) => {
    // Letters in the disc, rather than a picture or an icon
    const hasInitials = typeof props.children === "string" && !props.src;

    if (showSecondaryAvatar !== false && (secondarySrc || showSecondaryAvatar || secondaryAvatarProps)) {
      const { sx: secondarySx, ...restSecondaryAvatarProps } = secondaryAvatarProps || {};
      const primaryWidth = size ? SIZES[size].primary : parseSize(isValidSx(sx) ? sx.width : undefined);
      const primaryHeight = size ? SIZES[size].primary : parseSize(isValidSx(sx) ? sx.height : undefined);
      const secondarySize = getSecondarySize(sx, size);
      const gapY = secondarySize.width / 3;
      const gapX = secondarySize.height / 3;

      return (
        <Box
          sx={{
            display: "flex",
            height: primaryHeight + gapY,
            position: "relative",
            width: primaryWidth + gapX,
            ...(sx?.margin && { margin: sx.margin }),
            ...(sx?.m && { m: sx.m }),
            ...(sx?.marginTop && { marginTop: sx.marginTop }),
            ...(sx?.mt && { mt: sx.mt }),
            ...(sx?.marginRight && { marginRight: sx.marginRight }),
            ...(sx?.mr && { mr: sx.mr }),
            ...(sx?.marginBottom && { marginBottom: sx.marginBottom }),
            ...(sx?.mb && { mb: sx.mb }),
            ...(sx?.marginLeft && { marginLeft: sx.marginLeft }),
            ...(sx?.ml && { ml: sx.ml }),
            ...(sx?.marginX && { marginX: sx.marginX }),
            ...(sx?.mx && { mx: sx.mx }),
            ...(sx?.marginY && { marginY: sx.marginY }),
            ...(sx?.my && { my: sx.my }),
            ...(sx?.padding && { padding: sx.padding }),
            ...(sx?.p && { p: sx.p }),
            ...(sx?.paddingTop && { paddingTop: sx.paddingTop }),
            ...(sx?.pt && { pt: sx.pt }),
            ...(sx?.paddingRight && { paddingRight: sx.paddingRight }),
            ...(sx?.pr && { pr: sx.pr }),
            ...(sx?.paddingBottom && { paddingBottom: sx.paddingBottom }),
            ...(sx?.pb && { pb: sx.pb }),
            ...(sx?.paddingLeft && { paddingLeft: sx.paddingLeft }),
            ...(sx?.pl && { pl: sx.pl }),
            ...(sx?.paddingX && { paddingX: sx.paddingX }),
            ...(sx?.px && { px: sx.px }),
            ...(sx?.paddingY && { paddingY: sx.paddingY }),
            ...(sx?.py && { py: sx.py }),
          }}
        >
          <MuiAvatar
            {...props}
            ref={ref}
            sx={{
              ...getSizeSx(size, hasInitials),
              ...sx,
            }}
          />
          <MuiAvatar
            {...restSecondaryAvatarProps}
            src={secondarySrc}
            sx={{
              bottom: 0,
              height: secondarySize.height,
              outline: ({ palette }) => `2px solid ${palette.common.white}`,
              position: "absolute",
              right: 0,
              width: secondarySize.width,
              ...secondarySx,
            }}
          />
        </Box>
      );
    }

    return (
      <MuiAvatar
        {...props}
        ref={ref}
        sx={{
          ...getSizeSx(size, hasInitials),
          ...sx,
        }}
      />
    );
  },
);

Avatar.displayName = "Avatar";

export default Avatar;
