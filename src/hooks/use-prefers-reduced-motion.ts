import { useSyncExternalStore } from "react";

const motionQuery =
  typeof window === "undefined"
    ? null
    : window.matchMedia("(prefers-reduced-motion: reduce)");

const subscribe = (onChange: () => void) => {
  motionQuery?.addEventListener("change", onChange);
  return () => motionQuery?.removeEventListener("change", onChange);
};

const getSnapshot = () => motionQuery?.matches ?? false;
const getServerSnapshot = () => false;

/** Shared reduced-motion preference for all site animations. */
export const usePrefersReducedMotion = () =>
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
