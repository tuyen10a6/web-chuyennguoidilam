import type { ReactNode } from "react";
import type { MoreLink } from "@/components/sections/MoreLinks";
import type { ToolColumn, ToolRow } from "@/components/sections/ToolsTable";
import type { ComposerOption, FaqItem, IconName } from "@/types";
import {
  BookingPreview,
  CompanyPreview,
  DashboardPreview,
  ExpensePreview,
  JobsPreview,
  KanbanPreview,
  LandingPreview,
  LinkBioPreview,
  LoanPreview,
  PortfolioPreview,
  QuotePreview,
  WeddingPreview,
} from "@/components/features/vibe-code/ProductPreviews";

type ThreeStep = {
  icon: IconName;
  num: string;
  title: string;
  text: string;
};

export const THREE_STEPS: readonly ThreeStep[] = [
  { icon: "message", num: "BƯỚC 1", title: "Mô tả bằng lời", text: "Bạn viết bằng tiếng Việt: trang này cho ai, có những phần nào, bấm nút thì chuyện gì xảy ra." },
  { icon: "code", num: "BƯỚC 2", title: "AI viết code", text: "AI tạo ra các file code. Bạn không cần đọc hiểu từng dòng, chỉ cần mở lên xem kết quả." },
  { icon: "rocket", num: "BƯỚC 3", title: "Xem, sửa, đưa lên mạng", text: "Chưa ưng chỗ nào thì nói AI sửa chỗ đó. Ưng rồi thì đưa lên mạng, gửi link cho mọi người." },
];

export type ProductLevelClass = "level-de" | "level-vua" | "level-kho";

export type ProductCardData = {
  title: string;
  text: string;
  level: string;
  levelClass: ProductLevelClass;
  time: string;
  /** Small realistic screen of the finished product. */
  preview: ReactNode;
};

export type ProductTab = {
  key: string;
  label: string;
  products: readonly ProductCardData[];
};

export const PRODUCT_TABS: readonly ProductTab[] = [
  {
    key: "ca-nhan",
    label: "Cho cá nhân",
    products: [
      {
        title: "Trang cá nhân, portfolio",
        text: "Giới thiệu bản thân, kinh nghiệm và dự án để gửi kèm CV.",
        level: "Dễ",
        levelClass: "level-de",
        time: "1–2 buổi tối",
        preview: <PortfolioPreview />,
      },
      {
        title: "Landing page bán hàng online",
        text: "Một trang giới thiệu sản phẩm, có nút đặt hàng qua Zalo.",
        level: "Dễ",
        levelClass: "level-de",
        time: "2–3 buổi tối",
        preview: <LandingPreview />,
      },
      {
        title: "App quản lý chi tiêu cá nhân",
        text: "Ghi thu chi mỗi ngày, xem tháng này tiền đi đâu.",
        level: "Vừa",
        levelClass: "level-vua",
        time: "khoảng 1 tuần",
        preview: <ExpensePreview />,
      },
      {
        title: "Thiệp cưới, sự kiện online",
        text: "Thông tin buổi tiệc, bản đồ, nút xác nhận tham dự.",
        level: "Dễ",
        levelClass: "level-de",
        time: "1–2 buổi tối",
        preview: <WeddingPreview />,
      },
      {
        title: "Công cụ tính lãi vay mua nhà",
        text: "Nhập số tiền, lãi suất, số năm, ra số tiền trả mỗi tháng.",
        level: "Vừa",
        levelClass: "level-vua",
        time: "2–3 buổi tối",
        preview: <LoanPreview />,
      },
      {
        title: "Trang link-in-bio cho kênh",
        text: "Gom link Facebook, TikTok, Zalo, sản phẩm vào một trang.",
        level: "Dễ",
        levelClass: "level-de",
        time: "1 buổi tối",
        preview: <LinkBioPreview />,
      },
    ],
  },
  {
    key: "cong-ty",
    label: "Cho công ty",
    products: [
      {
        title: "Website giới thiệu công ty",
        text: "Dịch vụ, đội ngũ, liên hệ, đủ để khách tìm thấy và tin tưởng.",
        level: "Dễ",
        levelClass: "level-de",
        time: "3–5 buổi tối",
        preview: <CompanyPreview />,
      },
      {
        title: "Form đăng ký, đặt lịch có lưu dữ liệu",
        text: "Khách chọn ngày giờ, thông tin tự lưu vào bảng cho bạn xem.",
        level: "Vừa",
        levelClass: "level-vua",
        time: "khoảng 1 tuần",
        preview: <BookingPreview />,
      },
      {
        title: "Dashboard doanh số nội bộ",
        text: "Biểu đồ doanh số theo ngày, theo nhân viên, cập nhật từ bảng tính.",
        level: "Khó",
        levelClass: "level-kho",
        time: "2–3 tuần",
        preview: <DashboardPreview />,
      },
      {
        title: "Trang tuyển dụng",
        text: "Danh sách vị trí đang tuyển, mô tả công việc, nút ứng tuyển.",
        level: "Dễ",
        levelClass: "level-de",
        time: "2–3 buổi tối",
        preview: <JobsPreview />,
      },
      {
        title: "Công cụ báo giá tự động",
        text: "Chọn dịch vụ, số lượng, ra ngay bảng báo giá để gửi khách.",
        level: "Vừa",
        levelClass: "level-vua",
        time: "khoảng 1 tuần",
        preview: <QuotePreview />,
      },
      {
        title: "Quản lý công việc nhóm nhỏ",
        text: "Bảng việc cần làm, đang làm, đã xong cho nhóm 3–10 người.",
        level: "Khó",
        levelClass: "level-kho",
        time: "2–3 tuần",
        preview: <KanbanPreview />,
      },
    ],
  },
];

export type StepperStep = {
  label: string;
  title: string;
  text: string;
  prompt: string;
};

export const STEPPER_STEPS: readonly StepperStep[] = [
  {
    label: "buoc-1-mo-ta",
    title: "Viết mô tả sản phẩm",
    text: "Ghi rõ ai dùng, dùng để làm gì, có những trang nào. Mô tả càng rõ, AI làm càng đúng ý.",
    prompt: `Mình muốn làm [loại sản phẩm: website / web app] tên là [tên sản phẩm].
Người dùng là [ai dùng]. Họ vào để [làm gì].
Sản phẩm cần các trang: [danh sách trang].

Trước khi làm, hãy hỏi mình tối đa 5 câu để làm rõ. Sau đó viết bản mô tả sản phẩm gồm: mục tiêu, người dùng, danh sách trang, tính năng chính, và những gì CHƯA làm ở bản đầu tiên.`,
  },
  {
    label: "buoc-2-ban-dau-tien",
    title: "Ra lệnh cho AI tạo bản đầu tiên",
    text: "Đưa bản mô tả cho AI, xin một bản chạy được trước. Chưa cần đẹp, chưa cần đủ tính năng.",
    prompt: `Dựa trên bản mô tả dưới đây, hãy tạo bản đầu tiên của sản phẩm bằng HTML, CSS và JavaScript thuần.
- Ưu tiên hiển thị tốt trên điện thoại.
- Chưa cần đăng nhập, chưa cần database.
- Làm xong, liệt kê các file đã tạo và cách mở thử trên máy của mình.

[dán bản mô tả sản phẩm]`,
  },
  {
    label: "buoc-3-sua-giao-dien",
    title: "Sửa giao diện, thêm tính năng từng chút",
    text: "Mỗi lần chỉ xin một thay đổi, xem xong mới xin tiếp. Chụp màn hình chỗ chưa ưng gửi kèm cho AI.",
    prompt: `Ở trang [tên trang], phần [tên phần] đang bị [vấn đề, ví dụ: chữ quá nhỏ trên điện thoại / nút bị lệch sang phải].
Hãy sửa để [kết quả mong muốn].
Chỉ sửa đúng phần này, không đổi các phần khác. Sửa xong, giải thích ngắn bạn đã đổi những gì.`,
  },
  {
    label: "buoc-4-ket-noi-du-lieu",
    title: "Kết nối dữ liệu (form, database)",
    text: "Khi cần lưu đơn hàng, lượt đăng ký hay dữ liệu người dùng, nối sản phẩm với một database như Supabase.",
    prompt: `Mình muốn form [tên form] lưu dữ liệu vào Supabase. Các trường gồm: [danh sách trường, ví dụ: họ tên, số điện thoại, ngày hẹn].
Hãy hướng dẫn từng bước:
1. Tạo bảng trên Supabase
2. Lấy thông tin kết nối
3. Sửa code để gửi form vào bảng
Giải thích cho người không biết code, chỉ rõ bước nào mình phải tự bấm trên web Supabase. Không để lộ khóa bí mật trong code chạy trên trình duyệt, và bật bảo mật cho bảng (Row Level Security).`,
  },
  {
    label: "buoc-5-deploy",
    title: "Đưa lên mạng và gắn tên miền",
    text: "Deploy là đưa sản phẩm từ máy bạn lên mạng để ai cũng mở được. Vercel làm việc này miễn phí cho dự án nhỏ.",
    prompt: `Hướng dẫn mình đưa dự án này lên Vercel từ đầu:
1. Đưa code lên GitHub
2. Kết nối GitHub với Vercel và deploy
3. Gắn tên miền [tên miền của bạn] mua ở [nhà cung cấp tên miền]
Viết theo từng bước đánh số, mỗi bước ghi rõ bấm vào đâu. Nếu có lỗi hay gặp, ghi luôn cách xử lý.`,
  },
  {
    label: "buoc-6-do-va-sua",
    title: "Đo lượt truy cập, sửa tiếp",
    text: "Gắn công cụ đo để biết bao nhiêu người vào, họ bấm gì, thoát ở đâu. Rồi sửa dần theo số liệu thật.",
    prompt: `Thêm công cụ đo lượt truy cập (Vercel Analytics hoặc Google Analytics) vào dự án và hướng dẫn mình xem số liệu.
Sau đó, dựa trên số liệu tuần này: [dán số liệu: lượt xem, trang bị thoát nhiều, số lần bấm nút], hãy đề xuất 3 thay đổi nhỏ để nhiều người bấm nút [tên nút] hơn, xếp từ dễ làm nhất đến khó nhất.`,
  },
];

export const LANDING_PROMPT = {
  label: "landing-page-dau-tien",
  text: `Bạn là lập trình viên web kiêm người viết nội dung bán hàng. Hãy giúp mình làm một landing page (trang bán hàng 1 trang).

THÔNG TIN SẢN PHẨM
- Tên sản phẩm: [điền tên sản phẩm]
- Sản phẩm là gì, giải quyết vấn đề gì: [mô tả 2–3 câu]
- Giá: [giá bán, hoặc "liên hệ"]
- Đối tượng khách hàng: [đối tượng, ví dụ: mẹ bỉm sữa 25–35 tuổi ở Hà Nội]
- Màu sắc chủ đạo: [màu sắc, ví dụ: xanh lá #10a37f và trắng]
- Số Zalo nhận đơn: [số Zalo]

CẤU TRÚC TRANG (theo thứ tự)
1. Phần đầu: tiêu đề nói rõ lợi ích, 1 câu mô tả, nút "Đặt hàng qua Zalo"
2. Vấn đề khách đang gặp: 3 ý ngắn
3. Sản phẩm giải quyết thế nào: 3 lợi ích, mỗi lợi ích có icon
4. Hình sản phẩm: để khung trống có ghi chú [ảnh sản phẩm], mình sẽ thay sau
5. Bảng giá hoặc các gói
6. Câu hỏi thường gặp: 4 câu, đóng/mở được
7. Phần cuối: nhắc lại lợi ích chính và nút đặt hàng

YÊU CẦU KỸ THUẬT
- Một file HTML duy nhất, CSS và JavaScript viết luôn trong file
- Thiết kế cho điện thoại trước, hiển thị đẹp cả trên máy tính
- Nút "Đặt hàng qua Zalo" mở link https://zalo.me/[số Zalo] ở tab mới
- Có thêm 1 nút Zalo nổi ở góc phải dưới màn hình
- Font chữ hỗ trợ tiếng Việt (ví dụ Be Vietnam Pro từ Google Fonts)
- Không dùng ảnh nặng, icon vẽ bằng SVG
- Có thẻ title, meta description và thẻ chia sẻ Facebook (og:title, og:description)

YÊU CẦU NỘI DUNG
- Viết tiếng Việt, giọng gần gũi, câu ngắn
- Không bịa đánh giá khách hàng, không bịa số liệu
- Không hứa hẹn quá đà

Làm xong, hãy:
1. Đưa toàn bộ code của file
2. Hướng dẫn mình mở thử trên máy
3. Gợi ý 3 chỗ mình nên tự sửa lại cho đúng với sản phẩm thật`,
};

export const TOOLS_COLUMNS: readonly ToolColumn[] = [
  { heading: "Công cụ" },
  { heading: "Vai trò", label: "Vai trò" },
  { heading: "Chi phí khởi đầu", label: "Chi phí" },
];

export const TOOLS_ROWS: readonly ToolRow[] = [
  {
    name: "Claude / ChatGPT",
    cells: [
      "Lên ý tưởng, viết mô tả, viết và sửa code",
      <><span className="price">0đ</span> bản free, khoảng <span className="price">20 USD/tháng</span> bản trả phí</>,
    ],
  },
  {
    name: "Cursor",
    cells: [
      "Trình soạn code có AI, sửa code theo lời bạn nói",
      <><span className="price">0đ</span> bản free, khoảng <span className="price">20 USD/tháng</span> bản trả phí</>,
    ],
  },
  {
    name: "Pencil",
    cells: ["Thiết kế giao diện trên canvas, rồi chuyển sang code", "Xem bảng giá trên trang chủ Pencil"],
  },
  {
    name: "Vercel",
    cells: ["Đưa web lên mạng (deploy)", <><span className="price">0đ</span> cho dự án cá nhân</>],
  },
  {
    name: "Supabase",
    cells: ["Database, lưu dữ liệu form, đăng nhập", <><span className="price">0đ</span> gói free cho dự án nhỏ</>],
  },
  {
    name: "Tên miền .com / .vn",
    cells: [
      "Địa chỉ web riêng, ví dụ tencongty.vn",
      <>.com khoảng <span className="price">300.000đ/năm</span>, .vn khoảng <span className="price">800.000đ</span> năm đầu</>,
    ],
  },
];

export type CompareCard = {
  cardClass: "card col" | "card col hire";
  icon: IconName;
  title: string;
  subtitle: string;
  rows: readonly { term: string; detail: ReactNode }[];
  cta: string;
  ctaClass: "btn btn-ghost" | "btn btn-primary";
};

export const COMPARE_CARDS: readonly CompareCard[] = [
  {
    cardClass: "card col",
    icon: "book",
    title: "Tự học",
    subtitle: "Khóa vibe code 4 tuần",
    rows: [
      { term: "Thời gian", detail: "4 tuần, mỗi tối khoảng 1 tiếng" },
      { term: "Chi phí", detail: "Học phí khóa + công cụ (bắt đầu được với 0đ)" },
      { term: "Tự sửa về sau", detail: "Có. Bạn hiểu sản phẩm và tự sửa, tự làm thêm" },
      { term: "Phù hợp với", detail: "Người muốn tự làm nhiều sản phẩm, có thời gian buổi tối" },
    ],
    cta: "Hỏi về khóa học",
    ctaClass: "btn btn-ghost",
  },
  {
    cardClass: "card col hire",
    icon: "rocket",
    title: "Thuê mình làm",
    subtitle: "Có sản phẩm trong 3–7 ngày",
    rows: [
      { term: "Thời gian", detail: <><span className="nowrap">3–7 ngày</span> tùy độ phức tạp</> },
      { term: "Chi phí", detail: "Báo giá theo yêu cầu" },
      { term: "Tự sửa về sau", detail: "Mình bàn giao và hướng dẫn sửa nội dung cơ bản" },
      { term: "Phù hợp với", detail: "Chủ shop, chủ doanh nghiệp cần sản phẩm nhanh" },
    ],
    cta: "Nhận báo giá",
    ctaClass: "btn btn-primary",
  },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "Không biết tiếng Anh có làm được không?",
    answer: "Được. Bạn ra lệnh cho AI bằng tiếng Việt. Một số nút bấm trong công cụ là tiếng Anh, nhưng chỉ vài chữ lặp đi lặp lại, quen sau vài lần.",
  },
  {
    question: "Web làm bằng AI có bảo mật không?",
    answer: "Trang giới thiệu, landing page không lưu dữ liệu thì rủi ro thấp. Khi có form, database hay đăng nhập, bạn cần làm đúng vài nguyên tắc: không để lộ khóa bí mật, bật bảo mật cho bảng dữ liệu, nhờ AI rà lại code. Với hệ thống chứa dữ liệu nhạy cảm, nên có người có chuyên môn kiểm tra.",
  },
  {
    question: "Có cần trả phí hosting không?",
    answer: "Dự án nhỏ thường dùng được gói miễn phí của Vercel và Supabase. Thứ nên trả tiền là tên miền riêng, khoảng vài trăm nghìn mỗi năm (chi phí tham khảo).",
  },
  {
    question: "AI viết code sai thì sao?",
    answer: "Chuyện bình thường. Bạn copy thông báo lỗi, dán lại cho AI và mô tả chuyện gì đang xảy ra. Đa số lỗi được sửa sau 1–3 lần hỏi. Trong khóa học, mình chỉ cách mô tả lỗi để AI sửa nhanh.",
  },
  {
    question: "Làm web cho công ty có đủ chuyên nghiệp không?",
    answer: "Với website giới thiệu, landing page, form, công cụ nội bộ nhỏ thì đủ, nếu bạn chăm chút nội dung và kiểm tra kỹ trên điện thoại. Với hệ thống lớn, nhiều người dùng, nên làm cùng lập trình viên.",
  },
];

export const COMPOSER_OPTIONS: readonly ComposerOption[] = [
  { value: "học vibe code", label: "Học vibe code" },
  { value: "làm web cá nhân", label: "Làm web cá nhân" },
  { value: "làm web cho công ty", label: "Làm web cho công ty" },
  { value: "làm web app nội bộ", label: "Làm web app nội bộ" },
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
    pathClass: "path-video",
    href: "/video-ai",
    icon: "video",
    title: "Video AI",
    text: "Làm video kể chuyện, không cần quay mặt",
  },
];

export const CTA = {
  title: "Nhận checklist free, làm landing page đầu tiên ngay tuần này.",
  text: "Nhắn một câu, mình gửi checklist và prompt mẫu.",
};
