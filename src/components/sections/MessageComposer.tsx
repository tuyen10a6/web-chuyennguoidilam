"use client";

import { useRef, useState } from "react";
import { ContactLink } from "@/components/ui/ContactLink";
import { Icon } from "@/components/ui/Icon";
import { copyText, selectContents } from "@/lib/clipboard";
import { buildMessage } from "@/lib/composer";
import type { ComposerOption } from "@/types";

const COPIED_STATUS = "Đã copy, dán vào khung chat là xong";
const SELECT_STATUS = "Bạn bôi đen tin nhắn để copy nhé";

type MessageComposerProps = {
  /** Page name quoted in the message, e.g. "Trang chủ". */
  pageName: string;
  /** Id of the select; the label points at it. Must be unique per page. */
  selectId: string;
  /** Choices for "Bạn đang cần gì?"; the first one is selected initially. */
  options: readonly ComposerOption[];
};

/** Pre-filled message with copy buttons for Zalo and Messenger. */
export function MessageComposer({ pageName, selectId, options }: MessageComposerProps) {
  const [need, setNeed] = useState(options[0].value);
  const [status, setStatus] = useState("");
  const messageRef = useRef<HTMLParagraphElement>(null);
  const message = buildMessage(pageName, need);

  function handleCopy() {
    copyText(message).then((ok) => {
      if (ok) {
        setStatus(COPIED_STATUS);
        return;
      }
      setStatus(SELECT_STATUS);
      if (messageRef.current) selectContents(messageRef.current);
    });
  }

  return (
    <div className="composer" data-composer data-page={pageName}>
      <div className="field">
        <label htmlFor={selectId}>Bạn đang cần gì?</label>
        <select className="select" id={selectId} value={need} onChange={(event) => setNeed(event.target.value)}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
        <p className="note">Tin nhắn chỉ được copy vào máy bạn, trang này không lưu gì.</p>
      </div>
      <div className="chat-window">
        <div className="chat-top"><span className="dot"></span>Chuyện Người Đi Làm</div>
        <div className="chat-body">
          <p ref={messageRef} className="bubble me msg-text">{message}</p>
        </div>
        <div className="chat-actions">
          <ContactLink kind="zalo" className="btn btn-primary" data-send onClick={handleCopy}><Icon name="copy" />Copy &amp; mở Zalo</ContactLink>
          <ContactLink kind="messenger" className="btn btn-ghost" data-send onClick={handleCopy}><Icon name="copy" />Copy &amp; mở Messenger</ContactLink>
        </div>
        <p className="status" role="status">{status}</p>
      </div>
    </div>
  );
}
