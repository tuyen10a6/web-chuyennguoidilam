"use client";

import Link from "next/link";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { SectionHead } from "@/components/ui/SectionHead";
import { HOME_QUIZ_PATHS, HOME_QUIZ_QUESTIONS, type QuizOption, type QuizQuestion } from "@/data/home";
import { scoreQuiz } from "@/lib/quiz";

export function Quiz() {
  const [picks, setPicks] = useState<Partial<Record<QuizQuestion["name"], QuizOption>>>({});
  const answers = HOME_QUIZ_QUESTIONS.flatMap((question) => picks[question.name] ?? []);
  const goal = picks.q2?.path;
  const best = answers.length === HOME_QUIZ_QUESTIONS.length && goal
    ? scoreQuiz(answers.map((answer) => answer.score), goal)
    : undefined;
  const shown = best ? HOME_QUIZ_PATHS[best] : undefined;
  const link = shown ?? HOME_QUIZ_PATHS.ai;

  return (
    <section className="section section--alt" id="quiz-section">
      <div className="wrap">
        <SectionHead
          eyebrow="Mất 20 giây"
          title="Hướng nào hợp với bạn?"
          lead="Trả lời 3 câu, mình gợi ý trang nên đọc trước."
        />
        <form className="card quiz" id="quiz" onSubmit={(event) => event.preventDefault()}>
          {HOME_QUIZ_QUESTIONS.map((question, index) => (
            <fieldset key={question.name}>
              <legend><span className="num">{index + 1}</span>{question.question}</legend>
              <div className="options">
                {question.options.map((option) => (
                  <label key={option.label} className="option">
                    <input
                      type="radio"
                      name={question.name}
                      data-score={Object.entries(option.score).map(([key, points]) => `${key}:${points}`).join(",")}
                      data-path={option.path}
                      checked={picks[question.name] === option}
                      onChange={() => setPicks((prev) => ({ ...prev, [question.name]: option }))}
                    />
                    <span>{option.label}</span>
                  </label>
                ))}
              </div>
            </fieldset>
          ))}
          <div aria-live="polite">
            <p className="quiz-progress" id="quiz-progress">{`Đã trả lời ${answers.length}/${HOME_QUIZ_QUESTIONS.length} câu`}</p>
            <div className={shown ? `quiz-result ${shown.cls}` : "quiz-result"} id="quiz-result" hidden={!shown}>
              <p className="small muted">Gợi ý cho bạn</p>
              <h3 className="r-title">{link.title}</h3>
              <p className="r-text">{shown?.text}</p>
              <div className="btn-row">
                <Link className="btn btn-accent r-link" href={link.href}>
                  <span>{shown ? `Xem trang ${shown.title}` : "Xem trang"}</span>
                  <Icon name="arrow" />
                </Link>
              </div>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
