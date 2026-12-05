import type { ReactNode } from "react";
import type { MoreLink } from "@/components/sections/MoreLinks";
import type { OfferItem } from "@/components/sections/Offers";
import type { ToolColumn, ToolRow } from "@/components/sections/ToolsTable";
import type { ComposerOption, FaqItem, IconName } from "@/types";

export type TimelineItem = {
  time: string;
  title: string;
  before: string;
  after: string;
};

export type Task = {
  icon: IconName;
  title: string;
  desc: string;
  label: string;
  text: string;
  note?: string;
};

export type SafetyRule = {
  icon: IconName;
  title: string;
  text: string;
};

export type RoadmapStep = {
  week: string;
  title: string;
  text: string;
};

export const TIMELINE: readonly TimelineItem[] = [
  { time: "08:30", title: "Đọc và trả lời 30 email", before: "60 phút", after: "15 phút" },
  { time: "10:00", title: "Tổng hợp số liệu Excel từ 3 file", before: "90 phút", after: "15 phút" },
  { time: "13:30", title: "Viết biên bản cuộc họp 1 tiếng", before: "40 phút", after: "5 phút" },
  { time: "15:00", title: "Làm báo cáo tuần gửi sếp", before: "120 phút", after: "20 phút" },
  { time: "16:30", title: "Làm slide trình bày 10 trang", before: "90 phút", after: "20 phút" },
  { time: "17:30", title: "Soạn quy trình, tài liệu hướng dẫn", before: "60 phút", after: "15 phút" },
];

export const TASKS: readonly Task[] = [
  {
    icon: "mail",
    title: "Viết email",
    desc: "Trả lời khách, xin nghỉ, nhắc nợ lịch sự.",
    label: "viet-email",
    text: "Vai trò: Bạn là trợ lý viết email công việc chuyên nghiệp.\n\nBối cảnh: Mình là [chức danh] ở [tên công ty]. Mình cần gửi email cho [người nhận: khách hàng / sếp / đối tác] về việc [nội dung: trả lời khiếu nại đơn số ... / xin nghỉ phép ngày ... / nhắc thanh toán hóa đơn số ... đã quá hạn ... ngày].\n\nYêu cầu:\n- Giọng lịch sự, rõ ràng, không vòng vo.\n- Nếu là nhắc nợ: giữ thiện chí, nêu rõ số tiền [số tiền] và đề xuất hạn mới [ngày].\n- Không hứa điều mình chưa chắc làm được.\n\nĐịnh dạng đầu ra:\n1. Tiêu đề email\n2. Nội dung dưới 150 chữ\n3. Thêm 1 phiên bản ngắn hơn, giọng thân thiện hơn",
  },
  {
    icon: "doc",
    title: "Tóm tắt tài liệu, hợp đồng",
    desc: "Đọc nhanh tài liệu dài, nắm điểm cần chú ý.",
    label: "tom-tat-tai-lieu",
    text: "Vai trò: Bạn là chuyên viên đọc và phân tích tài liệu cho người bận rộn.\n\nBối cảnh: Dưới đây là [loại tài liệu: hợp đồng / báo cáo / quy định nội bộ] dài khoảng [số trang] trang. Mình là bên [tên bên mình] và cần nắm nhanh nội dung trước [cuộc họp / ngày ký].\n[dán nội dung tài liệu]\n\nYêu cầu:\n- Tóm tắt cho người không có thời gian đọc hết.\n- Liệt kê rõ: nghĩa vụ mỗi bên, thời hạn, số tiền, điều khoản phạt.\n- Đánh dấu những điểm có thể bất lợi cho bên mình.\n- Không tự suy diễn ngoài nội dung tài liệu.\n\nĐịnh dạng đầu ra:\n1. 5 gạch đầu dòng tóm tắt\n2. Bảng: Điều khoản | Nội dung | Cần lưu ý\n3. 3 câu hỏi nên hỏi lại trước khi ký hoặc duyệt",
    note: "Với hợp đồng quan trọng, vẫn cần người có chuyên môn pháp lý xem lại.",
  },
  {
    icon: "users",
    title: "Biên bản họp",
    desc: "Từ ghi chú lộn xộn hoặc file ghi âm.",
    label: "bien-ban-hop",
    text: "Vai trò: Bạn là thư ký cuộc họp cẩn thận.\n\nBối cảnh: Cuộc họp [tên cuộc họp] ngày [ngày], thành phần gồm [danh sách người dự và vai trò]. Dưới đây là ghi chú của mình hoặc bản chép lời từ file ghi âm:\n[dán ghi chú / bản chép lời]\n\nYêu cầu:\n- Bỏ phần nói lan man, giữ nguyên số liệu, tên người và quyết định.\n- Chỗ nào không rõ ai phụ trách thì ghi \"Cần xác nhận\".\n\nĐịnh dạng đầu ra:\n1. Mục tiêu cuộc họp (1 câu)\n2. Nội dung chính (gạch đầu dòng)\n3. Quyết định đã chốt\n4. Bảng: Việc cần làm | Người phụ trách | Hạn chót\n5. Vấn đề còn treo, cần họp tiếp",
    note: "Mẹo: dùng tính năng ghi âm có chép lời (ví dụ trên điện thoại) rồi dán bản chữ vào.",
  },
  {
    icon: "sheet",
    title: "Excel",
    desc: "Viết công thức, lọc, gộp dữ liệu, giải thích lỗi.",
    label: "excel-cong-thuc",
    text: "Vai trò: Bạn là chuyên gia Excel và Google Sheets, giải thích dễ hiểu cho người không giỏi công thức.\n\nBối cảnh: Mình có bảng [mô tả các cột, ví dụ: cột A là Ngày, cột B là Tên nhân viên, cột C là Doanh số], khoảng [số dòng] dòng, dùng [Excel / Google Sheets].\nMình cần: [mục tiêu, ví dụ: tính tổng doanh số theo từng nhân viên trong tháng 10 / gộp dữ liệu từ 3 sheet / lọc các đơn quá hạn].\nNếu đang bị lỗi, đây là công thức và thông báo lỗi: [dán công thức + lỗi]\n\nYêu cầu:\n- Đưa công thức dùng được ngay, ghi rõ đặt ở ô nào.\n- Giải thích từng phần của công thức bằng lời thường.\n- Chỉ cách tự kiểm tra kết quả có đúng không.\n\nĐịnh dạng đầu ra: Công thức → Giải thích → Các bước làm → 2 lỗi hay gặp và cách sửa",
  },
  {
    icon: "chart",
    title: "Báo cáo tuần, tháng",
    desc: "Từ số liệu thô ra báo cáo gửi sếp.",
    label: "bao-cao-tuan",
    text: "Vai trò: Bạn là trợ lý phân tích số liệu.\n\nBối cảnh: Dưới đây là doanh số tuần của phòng [tên phòng]:\n[dán số liệu]\nSố liệu tuần trước để so sánh: [dán số liệu tuần trước]\n\nYêu cầu: Hãy viết báo cáo tuần gửi trưởng phòng gồm:\n- 3 điểm chính\n- So sánh với tuần trước (tăng/giảm bao nhiêu %)\n- 2 rủi ro cần chú ý\n- 3 việc đề xuất tuần tới\nChỉ dùng số liệu mình đưa, không tự thêm số.\n\nĐịnh dạng đầu ra: Văn phong ngắn gọn, chuyên nghiệp, dưới 250 chữ, có tiêu đề cho từng phần.",
    note: "Luôn đối chiếu lại các con số với file gốc trước khi gửi.",
  },
  {
    icon: "slides",
    title: "Slide trình bày",
    desc: "Từ dàn ý ra khung slide và lời nói.",
    label: "slide-tu-dan-y",
    text: "Vai trò: Bạn là chuyên viên thiết kế bài trình bày.\n\nBối cảnh: Mình cần bộ slide [số trang] trang về [chủ đề] để trình bày cho [người nghe: sếp / khách hàng / cả phòng] trong [số phút] phút.\nDàn ý của mình:\n[dán dàn ý]\n\nYêu cầu:\n- Mỗi slide chỉ 1 thông điệp chính, tối đa 4 gạch đầu dòng.\n- Gợi ý hình minh họa hoặc loại biểu đồ phù hợp cho từng slide.\n- Slide cuối là kết luận và việc cần người nghe quyết định.\n\nĐịnh dạng đầu ra:\n1. Bảng: Slide | Tiêu đề | Nội dung | Gợi ý hình\n2. Lời nói gợi ý cho từng slide (2–3 câu)",
    note: "Có thể dán kết quả vào Gamma để tạo slide tự động.",
  },
  {
    icon: "globe",
    title: "Dịch, chuẩn hóa tiếng Anh",
    desc: "Dịch đúng thuật ngữ, sửa câu cho tự nhiên.",
    label: "dich-van-ban",
    text: "Vai trò: Bạn là biên dịch viên Anh – Việt trong lĩnh vực [ngành, ví dụ: logistics / kế toán / phần mềm].\n\nBối cảnh: Văn bản dưới đây sẽ gửi cho [người đọc: đối tác nước ngoài / sếp người nước ngoài / khách hàng].\n[dán văn bản]\n\nYêu cầu:\n- Dịch sang [tiếng Anh / tiếng Việt] tự nhiên, đúng thuật ngữ ngành.\n- Giữ nguyên số liệu, tên riêng, mã đơn hàng.\n- Nếu văn bản gốc là tiếng Anh: sửa lỗi ngữ pháp và viết lại cho chuyên nghiệp.\n\nĐịnh dạng đầu ra:\n1. Bản dịch hoàn chỉnh\n2. Bảng thuật ngữ đã dùng: Gốc | Dịch\n3. Những câu mình nên tự kiểm tra lại",
  },
  {
    icon: "sop",
    title: "Quy trình, SOP, onboarding",
    desc: "Biến cách làm trong đầu thành tài liệu.",
    label: "viet-sop",
    text: "Vai trò: Bạn là chuyên viên vận hành, chuyên viết quy trình dễ làm theo.\n\nBối cảnh: Công việc [tên công việc, ví dụ: xử lý đơn hoàn hàng] ở phòng [tên phòng]. Người đọc là [nhân viên mới / cộng tác viên].\nCách đang làm hiện tại:\n[mô tả các bước theo cách bạn vẫn làm]\n\nYêu cầu:\n- Viết thành quy trình chuẩn (SOP), mỗi bước có người làm, công cụ dùng và kết quả đầu ra.\n- Thêm các lỗi hay gặp và cách xử lý.\n- Câu ngắn, người mới đọc một lần là làm được.\n\nĐịnh dạng đầu ra:\n1. Mục đích và phạm vi\n2. Bảng: Bước | Việc cần làm | Ai làm | Đầu ra\n3. Checklist cuối ngày\n4. 5 câu hỏi thường gặp của người mới",
  },
];

export const TOOL_COLUMNS: readonly ToolColumn[] = [
  { heading: "Công cụ" },
  { heading: "Dùng cho việc gì", label: "Dùng cho" },
  { heading: "Miễn phí?", label: "Miễn phí?" },
  { heading: "Ghi chú", label: "Ghi chú" },
];

const FREE: ReactNode = <span className="yes">Có bản free</span>;

export const TOOL_ROWS: readonly ToolRow[] = [
  { name: "ChatGPT", cells: ["Viết email, tóm tắt, lên ý tưởng, đọc file", FREE, "Bản trả phí đọc file lớn và trả lời tốt hơn"] },
  { name: "Claude", cells: ["Viết dài, đọc tài liệu dài, văn phong tự nhiên", FREE, "Hợp tóm tắt hợp đồng, viết báo cáo"] },
  { name: "Gemini", cells: ["Làm việc cùng Gmail, Docs, Drive", FREE, "Tiện nếu công ty dùng Google Workspace"] },
  { name: "Microsoft Copilot", cells: ["AI trong Word, Excel, Outlook, Teams", "Bản chat free, bản trong Office tính phí", "Hợp công ty dùng Microsoft 365"] },
  { name: "Google Sheets + AI", cells: ["Viết công thức, phân loại, tóm tắt dữ liệu trong bảng", "Tùy gói Workspace", "Có thể nhờ ChatGPT/Claude viết công thức rồi dán vào"] },
  { name: "NotebookLM", cells: ["Hỏi đáp trên chính tài liệu của bạn", FREE, "Trả lời có dẫn nguồn trong tài liệu"] },
  { name: "Gamma", cells: ["Tạo slide từ dàn ý", "Có bản free, giới hạn lượt", "Xuất ra PowerPoint hoặc PDF"] },
];

export const SAFETY_RULES: readonly SafetyRule[] = [
  { icon: "lock", title: "Không dán dữ liệu mật", text: "Không đưa thông tin khách hàng, số tài khoản, hợp đồng mật vào AI. Thay bằng tên giả hoặc [Khách hàng A] trước khi dán." },
  { icon: "check-data", title: "Luôn kiểm tra lại số liệu", text: "AI có thể tính sai hoặc tự thêm số. Đối chiếu với file gốc trước khi gửi sếp hay khách hàng." },
  { icon: "tag", title: "Ghi rõ khi có AI hỗ trợ", text: "Nếu công ty yêu cầu, ghi chú nội dung có AI hỗ trợ. Hỏi trước quy định nội bộ về công cụ được phép dùng." },
];

export const ROADMAP: readonly RoadmapStep[] = [
  { week: "Tuần 1", title: "Email, tóm tắt", text: "Viết và trả lời email, tóm tắt tài liệu dài, biên bản họp." },
  { week: "Tuần 2", title: "Excel và số liệu", text: "Công thức, lọc, gộp dữ liệu, đọc lỗi, làm bảng tổng hợp." },
  { week: "Tuần 3", title: "Báo cáo, slide", text: "Báo cáo tuần/tháng từ số liệu thô, slide từ dàn ý." },
  { week: "Tuần 4", title: "Tự động hóa việc lặp lại", text: "Lưu câu lệnh thành mẫu, nối các bước thành quy trình chạy hằng tuần." },
];

export const OFFERS: readonly OfferItem[] = [
  {
    icon: "gift",
    title: "Quà free",
    price: "0đ",
    features: ["50 câu lệnh AI văn phòng", "Mẫu báo cáo tuần", "Vào nhóm hỏi đáp"],
    ctaLabel: "Nhận qua Zalo",
    ctaVariant: "btn-ghost",
  },
  {
    badge: "Nổi bật",
    title: "Khóa thực chiến 4 tuần",
    oldPrice: "3.990.000đ",
    price: "1.890.000đ",
    features: ["Theo lộ trình 4 tuần bên dưới", "Bài tập bằng chính việc của bạn", "Hỏi đáp trong nhóm học viên"],
    ctaLabel: "Đăng ký qua Zalo",
    ctaVariant: "btn-primary",
  },
  {
    icon: "users",
    title: "Setup AI cho đội nhóm",
    price: "Báo giá theo số người",
    smallPrice: true,
    features: ["Chọn công cụ hợp với công ty", "Bộ câu lệnh riêng cho từng vị trí", "Buổi hướng dẫn cho cả nhóm"],
    ctaLabel: "Hỏi báo giá",
    ctaVariant: "btn-ghost",
  },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "Dùng AI có bị sếp đánh giá không?",
    answer: "Sếp đánh giá kết quả. AI chỉ làm bản nháp, bạn vẫn là người kiểm tra và chịu trách nhiệm. Nếu công ty có quy định về AI, cứ làm đúng quy định và nói rõ khi được hỏi.",
  },
  {
    question: "Dữ liệu công ty có an toàn không?",
    answer: "Tùy cách bạn dùng. Không dán dữ liệu mật, thông tin khách hàng vào bản free. Thay tên thật bằng tên giả. Nếu công ty có gói doanh nghiệp (Copilot, Gemini cho Workspace...), ưu tiên dùng gói đó.",
  },
  {
    question: "Không giỏi tiếng Anh có dùng được không?",
    answer: "Được. Các công cụ ở trên đều hiểu và trả lời tiếng Việt khá tốt. Toàn bộ câu lệnh mẫu trên trang này đều viết bằng tiếng Việt.",
  },
  {
    question: "Nên trả phí công cụ nào trước?",
    answer: "Dùng bản free 2–3 tuần trước. Thấy mình dùng công cụ nào nhiều nhất thì trả phí công cụ đó. Với đa số dân văn phòng, một tài khoản ChatGPT hoặc Claude là đủ.",
  },
];

export const COMPOSER_OPTIONS: readonly ComposerOption[] = [
  { value: "viết email nhanh hơn bằng AI", label: "Viết email nhanh hơn" },
  { value: "dùng AI để làm Excel", label: "Dùng AI cho Excel" },
  { value: "làm báo cáo tuần, tháng bằng AI", label: "Làm báo cáo bằng AI" },
  { value: "làm slide nhanh bằng AI", label: "Làm slide bằng AI" },
  { value: "tìm hiểu khóa thực chiến 4 tuần", label: "Học khóa thực chiến 4 tuần" },
  { value: "setup AI cho đội nhóm ở công ty", label: "Setup AI cho đội nhóm" },
];

export const MORE_LINKS: readonly MoreLink[] = [
  { pathClass: "path-vibe", href: "/vibe-code", icon: "code", title: "Vibe code", text: "Tự làm website, web app không cần biết code" },
  { pathClass: "path-video", href: "/video-ai", icon: "video", title: "Video AI", text: "Làm video kể chuyện, không cần quay mặt" },
];

export const CTA = {
  title: "Bắt đầu với 50 câu lệnh free, thử ngay với email sáng mai.",
  text: "Nhắn một câu, mình gửi bộ câu lệnh và mẫu báo cáo tuần.",
};
