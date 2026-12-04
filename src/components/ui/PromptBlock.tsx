"use client";

import { useEffect, useRef, useState } from "react";
import { copyText, selectContents } from "@/lib/clipboard";
import { highlightPlaceholders } from "@/lib/prompt";
import { Icon } from "./Icon";

const RESET_DELAY_MS = 2000;


/** Prompt with a copy button; `[placeholders]` in `text` are highlighted. */
export function PromptBlock({ label, text, tall = false }: { label: string; text: string; tall?: boolean }) {
  const [copyLabel, setLabel] = useState("Copy");
  const [done, setDone] = useState(false);
  const preRef = useRef<HTMLPreElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  function handleCopy() {
    const pre = preRef.current;
    if (!pre) return;
    copyText(pre.innerText.trim()).then((ok) => {
      clearTimeout(timerRef.current);
      if (ok) {
        setLabel("Đã copy");
        setDone(true);
      } else {
        setLabel("Bôi đen để copy");
        selectContents(pre);
      }
      timerRef.current = setTimeout(() => {
        setLabel("Copy");
        setDone(false);
      }, RESET_DELAY_MS);
    });
  }

  return (
    <div className={tall ? "prompt tall" : "prompt"}>
      <div className="prompt-head">
        <span className="prompt-label">{label}</span>
        <button className={done ? "copy-btn is-done" : "copy-btn"} type="button" onClick={handleCopy}>
          <Icon name="copy" />
          <span className="copy-label" aria-live="polite">{copyLabel}</span>
        </button>
      </div>
      <pre ref={preRef}>{highlightPlaceholders(text)}</pre>
    </div>
  );
}
