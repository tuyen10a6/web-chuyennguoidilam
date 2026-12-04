import Link from "next/link";
import { LogoMark } from "@/components/ui/LogoMark";
import { SITE_NAME } from "@/data/site";

export function Logo() {
  return (
    <Link className="logo" href="/" aria-label={`${SITE_NAME} – về trang chủ`}>
      <LogoMark />
      <span>{SITE_NAME}</span>
    </Link>
  );
}
