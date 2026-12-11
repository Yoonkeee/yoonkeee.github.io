"use client";

import { useEffect } from "react";

/** Window event fired with the clicked link as `detail`, just before an in-page jump scrolls away from it. */
export const IN_PAGE_JUMP = "in-page-jump";

/** Scroll ranges over which a `[data-pinned]` sticky element holds the screen still while the page scrolls. */
function pinnedRanges() {
  return [...document.querySelectorAll<HTMLElement>("[data-pinned]")].map((sticky) => {
    const holder = sticky.parentElement!.getBoundingClientRect();
    const start = holder.top + window.scrollY - (parseFloat(getComputedStyle(sticky).top) || 0);
    return { start, end: start + holder.height - sticky.offsetHeight };
  });
}

/**
 * Call before a smooth scroll to `top`. A smooth scroll across the whole page moves hundreds of pixels a frame and
 * stutters while the browser paints every screen it passes, so a trip longer than three screens first lands two
 * screens short of `top` at once, leaving the smooth scroll only the last two screens. The smooth part also starts
 * past any pinned range on the way, where the screen would stand still mid-scroll and read as a stall.
 */
export function approach(top: number) {
  const from = window.scrollY;
  const direction = Math.sign(top - from);
  const glide = window.innerHeight * 2;
  let start = Math.abs(top - from) > glide * 1.5 ? top - direction * glide : from;
  for (const range of pinnedRanges()) {
    if (direction > 0 && range.end > start && range.end < top) start = range.end;
    if (direction < 0 && range.start < start && range.start > top) start = range.start;
  }
  if (start !== from) window.scrollTo({ top: start, behavior: "instant" });
}

/**
 * Same-page anchor links scroll without adding a history entry or a #fragment to the URL,
 * so Back leaves the page instead of stepping through every section that was visited.
 */
export function InPageLinks() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href*='#']");
      if (!(link instanceof HTMLAnchorElement) || link.target) return;
      if (link.origin !== location.origin || link.pathname !== location.pathname || link.search !== location.search) return;
      const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (!target) return;

      event.preventDefault();
      window.dispatchEvent(new CustomEvent(IN_PAGE_JUMP, { detail: link }));
      approach(target.getBoundingClientRect().top + window.scrollY);
      target.scrollIntoView({ block: "start" });
      // Fragment navigation moves keyboard focus to the target; keep that for skip links and section jumps.
      if (target.tabIndex < 0 && !target.hasAttribute("tabindex")) {
        target.setAttribute("tabindex", "-1");
        target.dataset.anchorFocus = "";
        target.addEventListener(
          "blur",
          () => {
            target.removeAttribute("tabindex");
            delete target.dataset.anchorFocus;
          },
          { once: true },
        );
      }
      target.focus({ preventScroll: true });
    };

    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  return null;
}
