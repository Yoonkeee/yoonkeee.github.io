"use client";

import { useEffect, useRef, useState } from "react";
import { MailIcon } from "./icons";
import styles from "./EmailCopyButton.module.css";

const MESSAGES = {
  copied: "메일주소가 복사되었습니다.",
  failed: "메일주소를 복사하지 못했습니다.",
};

export function EmailCopyButton({ email, className }: { email: string; className?: string }) {
  const [result, setResult] = useState<keyof typeof MESSAGES>("copied");
  const [visible, setVisible] = useState(false);
  const hideTimer = useRef<number>(undefined);

  useEffect(() => () => window.clearTimeout(hideTimer.current), []);

  const copy = async () => {
    window.clearTimeout(hideTimer.current);
    try {
      await navigator.clipboard.writeText(email);
      setResult("copied");
    } catch {
      // The clipboard can be refused (permissions, insecure context); the notice says so instead of claiming success.
      setResult("failed");
    }
    setVisible(true);
    hideTimer.current = window.setTimeout(() => setVisible(false), 2000);
  };

  return (
    <span className={styles.wrap}>
      <button type="button" className={className} aria-label={`메일주소 ${email} 복사`} onClick={copy}>
        <MailIcon />
        {email}
      </button>
      <span className={styles.notice} role="status" data-visible={visible}>
        {visible ? MESSAGES[result] : ""}
      </span>
    </span>
  );
}
