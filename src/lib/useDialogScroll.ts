"use client";

import { useEffect, useRef } from "react";
import type { RefObject } from "react";
import Lenis from "lenis";

/**
 * Gives an open dialog's scroll area its own Lenis instance.
 *
 * The page-level Lenis is stopped while a dialog is open, but a stopped Lenis
 * still swallows wheel events. Without this instance the `.dialog-scroll`
 * container can't move, so long notes and case studies get clipped.
 */
export function useDialogScroll(ref: RefObject<HTMLElement | null>, active: boolean, resetKey?: unknown) {
  const lenisRef = useRef<Lenis | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!active || !el) return;

    // The page Lenis is never created with reduced motion, so leave native scrolling alone.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const lenis = new Lenis({
      wrapper: el,
      content: el,
      lerp: 0.1,
      autoRaf: true,
    });
    lenisRef.current = lenis;

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [ref, active]);

  // Reset through Lenis too, otherwise leftover inertia pulls the new content back down.
  useEffect(() => {
    if (!active) return;
    lenisRef.current?.scrollTo(0, { immediate: true });
  }, [active, resetKey]);
}
