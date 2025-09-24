import { LessonSummary, languageLabels } from "@openlingo/shared";
import clsx from "clsx";

type LessonCardProps = {
  lesson: LessonSummary;
};

const focusCopy: Record<LessonSummary["focus"], string> = {
  vocabulary: "Vocabulary",
  grammar: "Grammar",
  listening: "Listening",
  speaking: "Speaking",
  culture: "Culture"
};

export function LessonCard({ lesson }: LessonCardProps) {
  return (
    <article className="card">
      <div className="lesson-meta">
        <span>{languageLabels[lesson.language]}</span>
        <span className={clsx({ advanced: lesson.level === "advanced" })}>
          {lesson.level.toUpperCase()}
        </span>
      </div>
      <h3>{lesson.title}</h3>
      <p>{lesson.description}</p>
      <div className="lesson-meta">
        <span>{focusCopy[lesson.focus]}</span>
        <span>{lesson.xp} XP</span>
      </div>
    </article>
  );
}
