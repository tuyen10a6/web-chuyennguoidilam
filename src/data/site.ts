import type { ContactKind, NavItem, PageKey, PageMeta } from "@/types";

export const SITE_NAME = "Chuyện Người Đi Làm";

export const CONTACT = {
  zalo: "0853675166",
  zaloLink: "https://zalo.me/0853675166",
  messenger: "https://m.me/61596104512540",
  page: "https://www.facebook.com/profile.php?id=61596104512540",
};

export const CONTACT_URLS: Record<ContactKind, string> = {
  zalo: CONTACT.zaloLink,
  messenger: CONTACT.messenger,
  page: CONTACT.page,
};

export const NAV: readonly NavItem[] = [
  { key: "ai", href: "/ai-van-phong", label: "AI văn phòng" },
  { key: "vibe", href: "/vibe-code", label: "Vibe code" },
  { key: "video", href: "/video-ai", label: "Video AI" },
  { key: "qua", href: "/#qua", label: "Quà free" },
];

export const PAGES: Record<PageKey, PageMeta> = {
  home: {
    path: "/",
    title: "Chuyện Người Đi Làm – Học AI cho người đi làm",
    description: "Người đi làm bình thường vẫn tự làm được website, video và báo cáo bằng AI. Chia sẻ thực chiến từ người làm IT: AI văn phòng, vibe code, video AI. Nhận quà free qua Zalo.",
    og: "og-home.png",
    theme: "t-home",
    nav: null,
  },
  ai: {
    path: "/ai-van-phong",
    title: "AI cho dân văn phòng – Tăng tốc x10 việc hằng ngày",
    description: "Email, báo cáo, Excel, biên bản họp, slide: 8 việc hằng ngày kèm câu lệnh AI mẫu dùng được ngay, lộ trình 4 tuần và nguyên tắc dùng AI an toàn ở công ty.",
    og: "og-ai.png",
    theme: "t-ai",
    nav: "ai",
  },
  vibe: {
    path: "/vibe-code",
    title: "Vibe code – Tự làm website, web app không cần biết code",
    description: "Mô tả bằng tiếng Việt, để AI viết code. 12 sản phẩm mẫu cho cá nhân và công ty, quy trình 6 bước từ ý tưởng tới đưa lên mạng, kèm prompt mẫu copy được.",
    og: "og-vibe.png",
    theme: "t-vibe",
    nav: "vibe",
  },
  video: {
    path: "/video-ai",
    title: "Làm video AI từ A đến Z cho người mới",
    description: "Làm video kể chuyện, quảng cáo không cần quay mặt: quy trình 6 bước, prompt mẫu cho kịch bản, hình ảnh, chuyển động, công cụ và chi phí tham khảo.",
    og: "og-video.png",
    theme: "t-video",
    nav: "video",
  },
};
