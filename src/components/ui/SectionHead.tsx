import type { IconName } from "@/types";
import { Icon } from "./Icon";

type SectionHeadProps = {
  eyebrow?: string;
  /** Icon placed before the eyebrow text. */
  eyebrowIcon?: IconName;
  title: string;
  lead?: string;
  /** Adds the wide top margin used before a second heading inside a section. */
  spaced?: boolean;
};

export function SectionHead({ eyebrow, eyebrowIcon, title, lead, spaced = false }: SectionHeadProps) {
  return (
    <div className="section-head" style={spaced ? { marginTop: "clamp(56px,7vw,96px)" } : undefined}>
      {eyebrow && (
        <span className="eyebrow">
          {eyebrowIcon && <Icon name={eyebrowIcon} />}
          {eyebrow}
        </span>
      )}
      <h2>{title}</h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}
