import { Icon, IconProps } from "@iconify/react";
import { Box, BoxProps } from "@mui/material";

// Use BoxProps<'svg'> to ensure event handlers (onError, etc.) are compatible with SVG elements
// intersect with IconProps specific properties (rotate, flip, etc.)
type IconSpecificProps = Omit<IconProps, keyof BoxProps<'svg'>>;

interface IconifyProps extends BoxProps<'svg'>, IconSpecificProps {
  sx?: BoxProps['sx']; // Ensure sx is available (it is in BoxProps but good to be explicit if needed, though BoxProps<'svg'> has it)
  flipOnRTL?: boolean;
  icon: string;
}

/**
 * Optimized IconifyIcon component.
 *
 * Performance Improvement:
 * Previously, this component statically imported entire icon sets from @iconify-json/*,
 * which caused massive bundle bloat (loading thousands of unused icons).
 *
 * This refactored version passes the icon string (e.g., "mdi:home") directly to the
 * @iconify/react Icon component, allowing it to fetch icons on demand.
 *
 * Benefits:
 * - Significantly reduced initial bundle size.
 * - Faster application load time.
 * - Eliminated unused icon data from the build.
 */
const IconifyIcon = ({
  icon,
  flipOnRTL = false,
  sx,
  ...rest
}: IconifyProps) => {
  return (
    <Box
      component={icon ? Icon : "span"}
      {...(icon ? { icon } : {})}
      className='iconify'
      sx={[
        flipOnRTL && {
          transform: (theme) =>
            theme.direction === "rtl" ? "scaleX(-1)" : "none",
        },
        ...(Array.isArray(sx) ? sx : [sx]),
      ]}
      {...rest}
    />
  );
};

export default IconifyIcon;
