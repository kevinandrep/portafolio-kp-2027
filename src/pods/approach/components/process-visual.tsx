import { useId } from "react";
import styles from "./process-visual.module.css";

// The diagonal follows the staircase; the lower tip extends beyond the frame
// so that the deployment scene retains enough room at the bottom of the image.
const wedge = "M400 16 L1000 0 L1000 1000 L850 1000 C820 943 825 902 777 856 C730 811 754 764 707 714 C660 664 681 613 636 562 C590 510 610 460 563 408 C516 355 535 306 488 254 C444 205 454 148 422 98 C408 73 403 43 400 16 Z";

export function ProcessVisual() {
  const id = `process-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;

  return (
    <figure className={styles.visual} data-process-visual aria-hidden="true">
      <svg viewBox="0 0 1000 1000" preserveAspectRatio="none" focusable="false">
        <defs>
          <clipPath id={`${id}-shape`}><path d={wedge} /></clipPath>
          <filter id={`${id}-feather`} x="-5%" y="-5%" width="110%" height="110%">
            <feGaussianBlur stdDeviation="13" />
          </filter>
          <mask id={`${id}-edge`} maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000">
            <path d={wedge} fill="white" filter={`url(#${id}-feather)`} />
          </mask>
          <linearGradient id={`${id}-reveal-gradient`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="white" />
            <stop offset=".88" stopColor="white" />
            <stop offset="1" stopColor="black" />
          </linearGradient>
          <mask id={`${id}-reveal`} maskUnits="userSpaceOnUse" x="0" y="0" width="1000" height="1000">
            <rect x="0" y="0" width="1000" height="1140" fill={`url(#${id}-reveal-gradient)`} data-process-image-reveal />
          </mask>
          <linearGradient id={`${id}-tint`} x1="0" y1="1" x2="1" y2="0">
            <stop offset="0" stopColor="#b79bff" stopOpacity="0" />
            <stop offset="1" stopColor="#b79bff" stopOpacity=".16" />
          </linearGradient>
        </defs>
        <g clipPath={`url(#${id}-shape)`}>
          <g mask={`url(#${id}-reveal)`}>
            <image href="/images/software-process.webp" x="400" y="0" width="600" height="1000" preserveAspectRatio="none" mask={`url(#${id}-edge)`} />
            <path d={wedge} fill={`url(#${id}-tint)`} mask={`url(#${id}-edge)`} />
          </g>
        </g>
      </svg>
    </figure>
  );
}
