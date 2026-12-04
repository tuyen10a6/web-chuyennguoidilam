"use client";

import { useState } from "react";
import { PromptBlock } from "@/components/ui/PromptBlock";
import { SectionHead } from "@/components/ui/SectionHead";
import { STEPPER_STEPS } from "@/data/vibe-code";

export function Stepper() {
  const [active, setActive] = useState(0);

  return (
    <section className="section" id="quy-trinh">
      <div className="wrap">
        <SectionHead
          eyebrow="Quy trình"
          eyebrowIcon="list"
          title="Quy trình làm 1 sản phẩm từ A đến Z"
          lead="Mỗi bước có một câu lệnh mẫu. Dùng với Claude, ChatGPT hoặc Cursor đều được."
        />
        <ol className="stepper">
          {STEPPER_STEPS.map((step, index) => (
            <li key={step.label} className={index === active ? "is-active" : undefined}>
              <button
                className="step-head"
                type="button"
                aria-expanded={index === active}
                onClick={() => setActive(index)}
              >
                <span className="n">{index + 1}</span>
                <span className="t">{step.title}</span>
              </button>
              <div className="step-body">
                <p>{step.text}</p>
                <PromptBlock label={step.label} text={step.prompt} />
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
