import type { MoreLink } from "@/components/sections/MoreLinks";
import type { OfferItem } from "@/components/sections/Offers";
import type { ToolColumn, ToolRow } from "@/components/sections/ToolsTable";
import type { FaqItem, IconName, ComposerOption } from "@/types";

export type VideoType = {
  icon: IconName;
  title: string;
  text: string;
};

export type PipelineStep = {
  title: string;
  chips: readonly string[];
  time: string;
};

export type StepPrompt = {
  icon: IconName;
  title: string;
  subtitle: string;
  label: string;
  text: string;
};

export type CopyrightRule = {
  icon: IconName;
  title: string;
  text: string;
};

export const VIDEO_TYPES: readonly VideoType[] = [
  { icon: "heart", title: "Video kể chuyện cảm xúc", text: "Chuyện đi làm, tiền bạc, gia đình, như các video trên kênh này." },
  { icon: "megaphone", title: "Giới thiệu sản phẩm, quảng cáo", text: "Video ngắn cho shop, không cần thuê người mẫu hay studio." },
  { icon: "book", title: "Hướng dẫn, giải thích kiến thức", text: "Biến một bài viết dài thành video 60 giây dễ hiểu." },
  { icon: "smile", title: "Hoạt hình cho trẻ em", text: "Truyện kể, bài học nhỏ, nhân vật giữ nhất quán qua từng tập." },
  { icon: "zap", title: "Video ngắn bắt trend", text: "Reels, TikTok theo xu hướng, làm nhanh trong một buổi tối." },
  { icon: "building", title: "Video nội bộ công ty", text: "Đào tạo nhân viên mới, thông báo, giới thiệu quy trình." },
];

export const PIPELINE_STEPS: readonly PipelineStep[] = [
  { title: "Ý tưởng + hook", chips: ["Claude", "ChatGPT"], time: "15 phút" },
  { title: "Kịch bản có nhấn nhá, chia cảnh", chips: ["Claude", "ChatGPT"], time: "30 phút" },
  { title: "Giọng đọc AI", chips: ["ElevenLabs"], time: "15 phút" },
  { title: "Hình ảnh, video từng cảnh", chips: ["Kling", "Google Flow", "Midjourney"], time: "60–90 phút" },
  { title: "Dựng, nhạc, phụ đề", chips: ["CapCut"], time: "45 phút" },
  { title: "Thumbnail, tiêu đề, hashtag, đăng", chips: ["ChatGPT", "CapCut"], time: "15 phút" },
];

export const STEP_PROMPTS: readonly StepPrompt[] = [
  {
    icon: "script",
    title: "Kịch bản 60 giây có hook",
    subtitle: "Bước 1–2 · Claude, ChatGPT",
    label: "kich-ban-60s",
    text: `Bạn là biên kịch video ngắn tiếng Việt, chuyên chủ đề [chủ đề: tiền bạc / công việc / mua nhà / gia đình].

Viết kịch bản video 60 giây (khoảng 150–170 chữ) về: [ý tưởng của bạn].
Người xem: [đối tượng, ví dụ: người trẻ 24–30 tuổi đi làm ở thành phố].

Yêu cầu:
- 3 giây đầu là hook: một câu hỏi hoặc một sự thật gây tò mò, không chào hỏi.
- Kể bằng một tình huống cụ thể, có cảm xúc, không giảng đạo lý.
- Đánh dấu chỗ ngắt nghỉ bằng (...) và chữ cần nhấn giọng bằng *chữ*.
- Không bịa số liệu. Nếu dùng con số, ghi rõ là ví dụ.
- Kết bằng một câu đọng lại và lời mời bình luận.

Định dạng: bảng Thời gian | Lời đọc | Cảm xúc giọng.`,
  },
  {
    icon: "image",
    title: "Chia cảnh + prompt hình",
    subtitle: "Bước 4 · Midjourney, Kling, Google Flow",
    label: "chia-canh-prompt-hinh",
    text: `Dưới đây là kịch bản video của mình:
[dán kịch bản]

Hãy chia thành [số cảnh] cảnh, mỗi cảnh 4–6 giây. Với mỗi cảnh, viết:
- Lời đọc tương ứng
- Mô tả hình ảnh bằng tiếng Việt
- Prompt tạo ảnh bằng tiếng Anh, cùng một phong cách: [phong cách, ví dụ: cinematic, warm evening light, Vietnamese city, vertical 9:16]

Giữ nhân vật nhất quán giữa các cảnh: [mô tả nhân vật, ví dụ: nữ 27 tuổi, tóc ngang vai, áo sơ mi trắng].
Không dùng gương mặt người nổi tiếng hay người thật.
Định dạng: bảng Cảnh | Lời đọc | Mô tả | Prompt.`,
  },
  {
    icon: "motion",
    title: "Prompt chuyển động",
    subtitle: "Bước 4 · Kling, Google Flow",
    label: "prompt-chuyen-dong",
    text: `Mình có ảnh cho cảnh [số cảnh]: [mô tả ảnh].
Hãy viết prompt chuyển động bằng tiếng Anh để đưa vào [Kling / Google Flow], video dài 5 giây, gồm:
- Chuyển động máy quay (ví dụ: slow push in, gentle handheld)
- Chuyển động của nhân vật, nhẹ và tự nhiên
- Không khí, ánh sáng
- Những gì KHÔNG được xảy ra (méo mặt, thêm người lạ, chữ lạ xuất hiện)

Viết 2 phiên bản: một bản nhẹ nhàng, một bản kịch tính hơn.`,
  },
  {
    icon: "hash",
    title: "Tiêu đề + hashtag",
    subtitle: "Bước 6 · ChatGPT, Claude",
    label: "tieu-de-hashtag",
    text: `Video của mình nói về: [tóm tắt nội dung 2–3 câu].
Đăng trên [Facebook Reels / TikTok / YouTube Shorts], người xem là [đối tượng].

Hãy viết:
1. 5 tiêu đề dưới 60 ký tự, gây tò mò nhưng không giật tít sai sự thật
2. Mô tả video 2–3 câu, có lời mời bình luận
3. 8 hashtag: 3 hashtag phổ biến, 5 hashtag sát chủ đề
4. 3 ý tưởng chữ trên thumbnail, mỗi ý tối đa 5 chữ`,
  },
];

export const TOOLS_COLUMNS: readonly ToolColumn[] = [
  { heading: "Công cụ" },
  { heading: "Vai trò", label: "Vai trò" },
  { heading: "Chi phí khởi đầu", label: "Chi phí" },
];

export const TOOLS_ROWS: readonly ToolRow[] = [
  {
    name: "Claude / ChatGPT",
    cells: [
      "Ý tưởng, hook, kịch bản, chia cảnh, tiêu đề",
      <><span className="price">0đ</span> bản free, khoảng <span className="price">20 USD/tháng</span> bản trả phí</>,
    ],
  },
  {
    name: "ElevenLabs",
    cells: [
      "Giọng đọc AI tiếng Việt",
      <>Có gói free giới hạn, gói trả phí từ khoảng <span className="price">5 USD/tháng</span></>,
    ],
  },
  {
    name: "Kling",
    cells: [
      "Tạo video từ ảnh hoặc từ chữ",
      <>Có lượt dùng free, gói trả phí từ khoảng <span className="price">10 USD/tháng</span></>,
    ],
  },
  {
    name: "Google Flow",
    cells: ["Tạo video bằng mô hình Veo của Google", "Cần gói Google AI trả phí"],
  },
  {
    name: "Midjourney",
    cells: [
      "Tạo hình ảnh đẹp, nhiều phong cách",
      <>Từ khoảng <span className="price">10 USD/tháng</span></>,
    ],
  },
  {
    name: "CapCut",
    cells: [
      "Dựng video, chèn nhạc, phụ đề tự động",
      <><span className="price">0đ</span> bản free, bản Pro tính phí</>,
    ],
  },
];

export const COPYRIGHT_RULES: readonly CopyrightRule[] = [
  {
    icon: "face-off",
    title: "Không dùng mặt, giọng người thật",
    text: "Không tạo video có gương mặt hay giọng của người thật khi chưa được họ đồng ý, kể cả người nổi tiếng.",
  },
  {
    icon: "music",
    title: "Không dùng nhạc có bản quyền",
    text: "Dùng nhạc trong thư viện của CapCut, nền tảng đăng bài, hoặc nhạc bạn có quyền sử dụng.",
  },
  {
    icon: "tag",
    title: "Ghi rõ nội dung do AI tạo",
    text: 'Bật nhãn "nội dung AI" khi nền tảng yêu cầu, nhất là với hình ảnh trông giống thật.',
  },
];

export const OFFERS: readonly OfferItem[] = [
  {
    icon: "gift",
    title: "Quà free",
    price: "0đ",
    features: ["Mẫu kịch bản video 60 giây", "Bộ prompt chia cảnh", "Vào nhóm hỏi đáp"],
    ctaLabel: "Nhận qua Zalo",
    ctaVariant: "btn-ghost",
  },
  {
    badge: "Nổi bật",
    title: "Khóa làm video AI 4 tuần",
    oldPrice: "3.990.000đ",
    price: "1.890.000đ",
    features: ["Đi hết 6 bước, ra video đầu tiên", "Làm bằng chủ đề của chính bạn", "Hỏi đáp trong nhóm học viên"],
    ctaLabel: "Đăng ký qua Zalo",
    ctaVariant: "btn-primary",
  },
  {
    icon: "video",
    title: "Dịch vụ sản xuất video",
    price: "Theo gói số lượng",
    smallPrice: true,
    features: [
      <>Giao trong <span className="nowrap">2–5 ngày</span></>,
      "Kịch bản, giọng đọc, hình ảnh, dựng",
      "Cho kênh, sản phẩm hoặc nội bộ",
    ],
    ctaLabel: "Hỏi báo giá",
    ctaVariant: "btn-ghost",
  },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "Dùng AI có bị Facebook, TikTok bóp tương tác không?",
    answer: "Theo những gì mình thấy, nền tảng không phạt chỉ vì video làm bằng AI. Thứ bị hạn chế là nội dung kém, lặp lại, sao chép hoặc gây hiểu lầm. Hãy gắn nhãn AI khi được yêu cầu và làm nội dung có câu chuyện riêng.",
  },
  {
    question: "Giọng AI có tự nhiên không?",
    answer: "Giọng tiếng Việt hiện nay đã khá tự nhiên, nhất là khi kịch bản có đánh dấu ngắt nghỉ và nhấn nhá. Bạn nên nghe thử vài giọng và chỉnh tốc độ trước khi dùng.",
  },
  {
    question: "Mất bao lâu để làm xong 1 video?",
    answer: "Video 60 giây, khi đã quen quy trình, khoảng 2 tiếng (ví dụ ước tính). Mấy video đầu sẽ lâu hơn, vì bạn còn đang thử công cụ.",
  },
  {
    question: "Máy yếu có làm được không?",
    answer: "Được. Tạo hình, tạo giọng, tạo video đều chạy trên máy chủ của công cụ. Máy bạn chỉ cần chạy được trình duyệt và CapCut, hoặc dựng luôn trên điện thoại.",
  },
];

export const COMPOSER_OPTIONS: readonly ComposerOption[] = [
  { value: "học làm video AI", label: "Học làm video AI" },
  { value: "thuê làm video quảng cáo", label: "Thuê làm video quảng cáo" },
  { value: "thuê làm video cho kênh", label: "Thuê làm video cho kênh" },
];

export const MORE_LINKS: readonly MoreLink[] = [
  {
    pathClass: "path-ai",
    href: "/ai-van-phong",
    icon: "office",
    title: "AI cho dân văn phòng",
    text: "Email, báo cáo, Excel, slide nhanh gấp nhiều lần",
  },
  {
    pathClass: "path-vibe",
    href: "/vibe-code",
    icon: "code",
    title: "Vibe code",
    text: "Tự làm website, web app không cần biết code",
  },
];

export const CTA = {
  title: "Nhận mẫu kịch bản free, làm video AI đầu tiên tuần này.",
  text: "Nhắn một câu, mình gửi mẫu kịch bản và bộ prompt chia cảnh.",
};
