import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { highlightPlaceholders } from "./prompt";

function render(text: string): string {
  return renderToStaticMarkup(<>{highlightPlaceholders(text)}</>);
}

describe("highlightPlaceholders", () => {
  it("wraps each bracketed placeholder in a span", () => {
    expect(render("Mình là [chức danh] ở [tên công ty].")).toBe(
      'Mình là <span class="ph">[chức danh]</span> ở <span class="ph">[tên công ty]</span>.',
    );
  });

  it("leaves text without brackets unchanged", () => {
    expect(render("không có chỗ điền")).toBe("không có chỗ điền");
  });

  it("does not treat brackets across a line break as a placeholder", () => {
    expect(render("[dòng\nmới]")).toBe("[dòng\nmới]");
  });
});
