import { ContactLink } from "@/components/ui/ContactLink";
import { Icon } from "@/components/ui/Icon";

type CtaBandProps = {
  title: string;
  text: string;
  /** Button style for Zalo; the home page uses a different colour scheme than the others. */
  zaloVariant: "btn-dark" | "btn-light";
  messengerVariant: "btn-light" | "btn-outline-light";
};

/** Full-width closing call to action with Zalo and Messenger buttons. */
export function CtaBand({ title, text, zaloVariant, messengerVariant }: CtaBandProps) {
  return (
    <section className="cta-band">
      <div className="wrap">
        <div>
          <h2>{title}</h2>
          <p>{text}</p>
        </div>
        <div className="btn-row">
          <ContactLink kind="zalo" className={`btn ${zaloVariant}`}><Icon name="zalo" />Nhắn Zalo</ContactLink>
          <ContactLink kind="messenger" className={`btn ${messengerVariant}`}><Icon name="messenger" />Nhắn Messenger</ContactLink>
        </div>
      </div>
    </section>
  );
}
