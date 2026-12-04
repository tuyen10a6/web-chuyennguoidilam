import { describe, expect, it } from "vitest";
import { buildMessage } from "./composer";

describe("buildMessage", () => {
  it("builds the greeting for the page and the selected need", () => {
    expect(buildMessage("Trang chủ", "nhận bộ quà khởi động free")).toBe(
      "Chào Chuyện Người Đi Làm, mình xem trang Trang chủ. Mình muốn nhận bộ quà khởi động free. Gửi mình quà free và tư vấn thêm nhé!",
    );
  });
});
