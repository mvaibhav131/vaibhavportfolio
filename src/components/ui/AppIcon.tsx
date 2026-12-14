import { useSyncExternalStore } from "react";
import { Icon } from "@iconify/react/offline";
import { getIcon, getIconsVersion, subscribeToIcons } from "@/lib/icons";

interface AppIconProps {
  icon: string;
  width?: number;
  height?: number;
  className?: string;
  "aria-hidden"?: boolean;
}

/** Renders an icon from the bundled collection; reserves its space until the collection has loaded. */
export function AppIcon({
  icon,
  width = 20,
  height = width,
  className,
  ...rest
}: AppIconProps) {
  useSyncExternalStore(subscribeToIcons, getIconsVersion, () => 0);
  const data = getIcon(icon);
  if (!data) {
    return (
      <span
        className={className}
        style={{ display: "inline-block", width, height }}
        aria-hidden
      />
    );
  }
  return (
    <Icon icon={data} width={width} height={height} className={className} {...rest} />
  );
}
