"use client";

import { useEffect, useRef, useState } from "react";
import { approach, IN_PAGE_JUMP } from "./InPageLinks";
import { ReturnIcon } from "./icons";
import styles from "./ReturnButton.module.css";

type Origin = { link: HTMLAnchorElement; top: number; left: boolean };

/** "로" after a vowel or ㄹ, "으로" after any other final consonant of the last Hangul syllable. */
function toParticle(place: string) {
  const syllable = place.charCodeAt(place.length - 1) - 0xac00;
  if (syllable < 0 || syllable > 11171) return "로";
  const final = syllable % 28;
  return final === 0 || final === 8 ? "로" : "으로";
}

/**
 * After an in-page link inside a block marked `data-return-label` (the name of that place) is followed, offers the
 * way back to where the link was read. It shows once the page has left that spot and fades out when the reader comes back, by this
 * button or by scrolling.
 */
export function ReturnButton() {
  const [place, setPlace] = useState("");
  const [visible, setVisible] = useState(false);
  const origin = useRef<Origin | null>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const from = origin.current;
      if (!from) return;
      const near = Math.abs(window.scrollY - from.top) < window.innerHeight / 4;
      if (!from.left) {
        from.left = !near;
        if (from.left) setVisible(true);
      } else if (near) {
        origin.current = null;
        setVisible(false);
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const onJump = (event: Event) => {
      const link = (event as CustomEvent<HTMLAnchorElement>).detail;
      const returnPlace = link.closest<HTMLElement>("[data-return-label]")?.dataset.returnLabel;
      if (!returnPlace) return;
      origin.current = { link, top: window.scrollY, left: false };
      setPlace(returnPlace);
      setVisible(false);
    };

    window.addEventListener(IN_PAGE_JUMP, onJump);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener(IN_PAGE_JUMP, onJump);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  const goBack = () => {
    const from = origin.current;
    if (!from) return;
    origin.current = null;
    setVisible(false);
    approach(from.top);
    window.scrollTo({ top: from.top });
    // The button fades away, so keyboard focus returns to the link the jump started from.
    from.link.focus({ preventScroll: true });
  };

  return (
    <button type="button" className={styles.button} data-visible={visible} onClick={goBack}>
      <ReturnIcon />
      <span className={styles.text}>
        <span className={styles.place}>{place}</span>
        {`${toParticle(place)} 돌아가기`}
      </span>
    </button>
  );
}
