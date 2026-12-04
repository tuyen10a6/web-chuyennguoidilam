"use client";

import { useSyncExternalStore } from "react";

const PRERENDERED_YEAR = 2026;

function subscribe(): () => void {
  return () => {};
}

export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => PRERENDERED_YEAR,
  );
  return <span data-year="">{year}</span>;
}
