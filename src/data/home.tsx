import type { QuizScore } from "@/lib/quiz";
import type { ComposerOption, FaqItem, IconName, QuizPath, QuizPathKey } from "@/types";

type PathClass = "path-ai" | "path-vibe" | "path-video";

export type PathCard = {
  pathClass: PathClass;
  icon: IconName;
  href: string;
  title: string;
  text: string;
  points: readonly string[];
};

export type GiftItem = {
  pathClass?: PathClass;
  icon: IconName;
  title: string;
  text: string;
};

export type QuizOption = {
  label: string;
  score: QuizScore;
  /** Goal path chosen by this answer; only the second question sets it. */
  path?: QuizPathKey;
};

export type QuizQuestion = {
  name: "q1" | "q2" | "q3";
  question: string;
  options: readonly QuizOption[];
};

export const HOME_PATH_CARDS: readonly PathCard[] = [
  {
    pathClass: "path-ai",
    icon: "office",
    href: "/ai-van-phong",
    title: "AI cho dân văn phòng",
    text: "Email, báo cáo, Excel, slide nhanh gấp nhiều lần.",
    points: [
      "8 việc hằng ngày kèm câu lệnh mẫu",
      "Lộ trình 4 tuần, mỗi tối 30 phút",
      "Nguyên tắc dùng AI an toàn ở công ty",
    ],
  },
  {
    pathClass: "path-vibe",
    icon: "code",
    href: "/vibe-code",
    title: "Vibe code",
    text: "Tự làm website, web app cho bản thân hoặc công ty, không cần biết code.",
    points: [
      "12 sản phẩm mẫu cho cá nhân và công ty",
      "Quy trình 6 bước từ ý tưởng tới lên mạng",
      "Prompt tạo landing page đầu tiên",
    ],
  },
  {
    pathClass: "path-video",
    icon: "video",
    href: "/video-ai",
    title: "Video AI",
    text: "Làm video kể chuyện, quảng cáo, không cần quay mặt.",
    points: [
      "6 loại video làm được bằng AI",
      "Quy trình 6 bước, từ hook tới đăng bài",
      "Prompt mẫu cho kịch bản và hình ảnh",
    ],
  },
];

export const HOME_QUIZ_QUESTIONS: readonly QuizQuestion[] = [
  {
    name: "q1",
    question: "Công việc hiện tại của bạn?",
    options: [
      { label: "Nhân viên văn phòng", score: { ai: 2 } },
      { label: "Chủ shop, bán hàng online", score: { vibe: 1, video: 1 } },
      { label: "Chủ doanh nghiệp nhỏ", score: { vibe: 2 } },
      { label: "Làm nội dung, marketing", score: { video: 2 } },
    ],
  },
  {
    name: "q2",
    question: "Bạn muốn đạt điều gì trước?",
    options: [
      { label: "Bớt việc lặp lại, về sớm hơn", score: { ai: 3 }, path: "ai" },
      { label: "Có website, công cụ của riêng mình", score: { vibe: 3 }, path: "vibe" },
      { label: "Có video cho kênh hoặc sản phẩm", score: { video: 3 }, path: "video" },
      { label: "Chưa rõ, muốn thử cái dễ nhất", score: { ai: 1 }, path: "ai" },
    ],
  },
  {
    name: "q3",
    question: "Mỗi tuần bạn rảnh được bao lâu?",
    options: [
      { label: "Dưới 2 tiếng", score: { ai: 1 } },
      { label: "Khoảng 2–5 tiếng", score: { video: 1 } },
      { label: "Trên 5 tiếng", score: { vibe: 1 } },
    ],
  },
];

export const HOME_QUIZ_PATHS: Record<QuizPathKey, QuizPath> = {
  ai: {
    title: "AI cho dân văn phòng",
    text: "Bạn đang cần bớt việc lặp lại ở công ty. Bắt đầu từ email, Excel và báo cáo là thấy khác ngay trong tuần đầu.",
    href: "/ai-van-phong",
    cls: "path-ai",
  },
  vibe: {
    title: "Vibe code",
    text: "Bạn muốn có website hoặc công cụ của riêng mình. Mô tả bằng tiếng Việt, để AI viết code, bạn kiểm tra và sửa.",
    href: "/vibe-code",
    cls: "path-vibe",
  },
  video: {
    title: "Video AI",
    text: "Bạn hợp với làm nội dung. Học quy trình 6 bước để ra video kể chuyện, quảng cáo mà không cần quay mặt.",
    href: "/video-ai",
    cls: "path-video",
  },
};

export const HOME_GIFT_ITEMS: readonly GiftItem[] = [
  {
    pathClass: "path-ai",
    icon: "message",
    title: "50 câu lệnh AI văn phòng",
    text: "Email, Excel, báo cáo, biên bản họp, slide",
  },
  {
    pathClass: "path-vibe",
    icon: "list",
    title: "Checklist làm landing page đầu tiên",
    text: "Từ viết mô tả tới đưa lên mạng",
  },
  {
    pathClass: "path-video",
    icon: "script",
    title: "Mẫu kịch bản video",
    text: "Hook, chia cảnh, lời đọc có nhấn nhá",
  },
  {
    icon: "users",
    title: "Nhóm hỏi đáp",
    text: "Kẹt chỗ nào thì hỏi, mọi người cùng gỡ",
  },
];

export const HOME_COMPOSER_OPTIONS: readonly ComposerOption[] = [
  { value: "nhận bộ quà khởi động free", label: "Nhận bộ quà khởi động free" },
  { value: "tìm hiểu khóa AI cho dân văn phòng", label: "Tìm hiểu khóa AI văn phòng" },
  { value: "tìm hiểu khóa vibe code", label: "Tìm hiểu khóa vibe code" },
  { value: "tìm hiểu khóa làm video AI", label: "Tìm hiểu khóa làm video AI" },
  { value: "thuê làm website hoặc web app", label: "Thuê làm website, web app" },
  { value: "thuê làm video AI", label: "Thuê làm video AI" },
];

export const HOME_FAQ: readonly FaqItem[] = [
  {
    question: "Không biết code có học được không?",
    answer: "Được. Mình làm IT nên biết người mới hay vướng ở đâu và hướng dẫn đúng chỗ đó. Với AI văn phòng, bạn chỉ cần biết gõ câu lệnh. Với vibe code, bạn mô tả bằng tiếng Việt, AI viết code, việc của bạn là kiểm tra và bảo nó sửa. Chỗ nào cần hiểu kỹ thuật, mình giải thích bằng lời thường.",
  },
  {
    question: "Có cần máy mạnh không?",
    answer: "Không. Hầu hết công cụ chạy trên trình duyệt, máy văn phòng bình thường là đủ. Làm video thì phần nặng do máy chủ của công cụ AI xử lý, máy bạn chỉ cần chạy được CapCut để dựng.",
  },
  {
    question: "Có tốn tiền mua công cụ không?",
    answer: "Bắt đầu được với bản miễn phí. Khi dùng nhiều, bạn có thể trả phí 1–2 công cụ thật sự cần, thường khoảng 20 USD/tháng mỗi công cụ (chi phí tham khảo, có thể thay đổi). Chỗ nào cần trả phí, mình nói rõ.",
  },
  {
    question: "Bận đi làm có theo kịp không?",
    answer: "Mỗi bài được chia nhỏ để làm trong 30–60 phút buổi tối. Học xong việc nào thì áp dụng luôn việc đó, không cần học hết mới dùng.",
  },
  {
    question: "Quà free có phải mua gì không?",
    answer: "Không. Bạn nhắn Zalo, mình gửi bộ quà. Nếu sau đó bạn muốn học khóa hoặc thuê làm thì mình tư vấn thêm, không bắt buộc gì cả.",
  },
];

export const HOME_CTA = {
  title: "Nhận quà free hôm nay, làm sản phẩm đầu tiên tuần này.",
  text: "Nhắn một câu, mình gửi 50 câu lệnh, checklist và mẫu kịch bản.",
};
