/** Builds the pre-filled Zalo/Messenger message for a page and the selected need. */
export function buildMessage(pageName: string, need: string): string {
  return `Chào Chuyện Người Đi Làm, mình xem trang ${pageName}. Mình muốn ${need}. Gửi mình quà free và tư vấn thêm nhé!`;
}
