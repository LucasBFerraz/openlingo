import { UserProgress, languageLabels, streakTips } from "@openlingo/shared";

type ProgressCardProps = {
  progress: UserProgress;
};

export function ProgressCard({ progress }: ProgressCardProps) {
  const goal = progress.dailyGoal * 7;
  const completion = Math.min(100, Math.round((progress.weeklyXp / goal) * 100));

  return (
    <article className="card">
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div>
          <div className="badge">{languageLabels[progress.language]}</div>
          <h3 style={{ marginTop: "0.75rem" }}>{progress.streak}-day streak</h3>
        </div>
        <div className="progress-ring">
          <span>{completion}%</span>
        </div>
      </header>
      <p>
        {progress.weeklyXp} XP this week &bull; Goal {goal} XP
      </p>
      <div className="progress-track" aria-hidden>
        <div className="progress-fill" style={{ width: `${completion}%` }} />
      </div>
      <small style={{ color: "#16a34a", fontWeight: 600 }}>{streakTips[progress.language]}</small>
    </article>
  );
}
