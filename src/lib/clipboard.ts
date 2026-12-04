const LEGACY_FALLBACK_DELAY_MS = 800;

function legacyCopy(text: string): boolean {
  try {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.top = "0";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

/** Copies text via the Clipboard API, falling back to `execCommand` when it fails or stalls. */
export function copyText(text: string): Promise<boolean> {
  if (navigator.clipboard && window.isSecureContext) {
    const timeout = new Promise<boolean>((resolve) => {
      setTimeout(() => resolve(legacyCopy(text)), LEGACY_FALLBACK_DELAY_MS);
    });
    const api = navigator.clipboard.writeText(text).then(
      () => true,
      () => legacyCopy(text),
    );
    return Promise.race([api, timeout]);
  }
  return Promise.resolve(legacyCopy(text));
}

/** Selects all content of an element so the user can copy it manually. */
export function selectContents(el: HTMLElement): void {
  const range = document.createRange();
  range.selectNodeContents(el);
  const selection = window.getSelection();
  selection?.removeAllRanges();
  selection?.addRange(range);
}
