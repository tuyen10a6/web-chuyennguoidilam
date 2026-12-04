import type { MouseEventHandler, ReactNode } from "react";
import { CONTACT_URLS } from "@/data/site";
import type { ContactKind } from "@/types";

type ContactLinkProps = {
  kind: ContactKind;
  className?: string;
  "aria-label"?: string;
  /** Marks the button that copies a composer message. */
  "data-send"?: true;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
  children: ReactNode;
};

/** Link to Zalo, Messenger or the Facebook page, opened in a new tab. */
export function ContactLink({
  kind,
  className,
  "aria-label": ariaLabel,
  "data-send": dataSend,
  onClick,
  children,
}: ContactLinkProps) {
  return (
    <a
      href={CONTACT_URLS[kind]}
      target="_blank"
      rel="noopener"
      data-contact={kind}
      className={className}
      aria-label={ariaLabel}
      data-send={dataSend ? "" : undefined}
      onClick={onClick}
    >
      {children}
    </a>
  );
}
