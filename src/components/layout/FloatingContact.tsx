import { ContactLink } from "@/components/ui/ContactLink";
import { Icon } from "@/components/ui/Icon";

export function FloatingContact() {
  return (
    <div className="fab">
      <ContactLink kind="zalo" className="fab-zalo" aria-label="Nhắn Zalo">
        <Icon name="zalo" />
      </ContactLink>
      <ContactLink kind="messenger" className="fab-mess" aria-label="Nhắn Messenger">
        <Icon name="messenger" />
      </ContactLink>
    </div>
  );
}
