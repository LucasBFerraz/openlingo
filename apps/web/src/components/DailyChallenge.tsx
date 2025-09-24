import { lessonCatalog, languageLabels } from "@openlingo/shared";

const dailyLesson = lessonCatalog.find((lesson) => lesson.id === "zh-tones-1") ?? lessonCatalog[0];

export function DailyChallenge() {
  return (
    <section className="dashboard" aria-labelledby="daily-focus">
      <div>
        <div className="badge">Daily focus</div>
        <h3 id="daily-focus">Dial in your tones</h3>
        <p style={{ color: "rgba(255,255,255,0.85)", lineHeight: 1.6 }}>
          Stay sharp with a five-minute practice tuned to your current streak. Complete this
          challenge to lock in a +10 XP boost for the day.
        </p>
      </div>
      <div className="dashboard-grid">
        <div className="dashboard-card">
          <strong>{dailyLesson.title}</strong>
          <span>{languageLabels[dailyLesson.language]}</span>
          <small>{dailyLesson.description}</small>
        </div>
        <div className="dashboard-card">
          <strong>Quick drills</strong>
          <small>Shadow five phrases, listen twice, then record yourself for instant feedback.</small>
        </div>
        <div className="dashboard-card">
          <strong>Boost rewards</strong>
          <small>+10 XP &bull; streak freeze bonus &bull; unlock tone tips pack</small>
        </div>
      </div>
    </section>
  );
}
