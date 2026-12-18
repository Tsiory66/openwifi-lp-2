import { cn } from "@/lib/utils";

interface BlurFadeProps {
  children: React.ReactNode;
  className?: string;
  /** Seconds before the animation starts */
  delay?: number;
  duration?: number;
  /** Direction the element enters from */
  direction?: "up" | "down" | "left" | "right" | "none";
  /** Distance travelled in px */
  offset?: number;
  /** Animate only the first time it enters the viewport */
  once?: boolean;
  /** Start animating immediately instead of waiting to scroll into view */
  inView?: boolean;
}

/**
 * Static reveal wrapper. It keeps its layout API without scroll listeners or
 * per-section animation work.
 */
export function BlurFade({
  children,
  className,
}: BlurFadeProps) {
  return <div data-slot="blur-fade" className={cn(className)}>{children}</div>;
}
