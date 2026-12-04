import type { ReactNode } from "react";

const PLACEHOLDER = /(\[[^\]\n]+\])/;

/** Wraps each `[placeholder]` in a prompt text in `<span class="ph">`. */
export function highlightPlaceholders(text: string): ReactNode[] {
  return text.split(PLACEHOLDER).map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="ph">
        {part}
      </span>
    ) : (
      part
    ),
  );
}
