import "./App.css";
import { DailyChallenge } from "./components/DailyChallenge";
import { LessonCard } from "./components/LessonCard";
import { ProgressCard } from "./components/ProgressCard";
import { languageLabels, lessonCatalog, progressOverview } from "@openlingo/shared";

const pillars = [
  {
    title: "Guided lessons",
    copy: "Personalized paths keep you moving with bite-sized sessions that fit your day."
  },
  {
    title: "Smart reviews",
    copy: "Adaptive review cards resurface the right words before you forget them."
  },
  {
    title: "Community driven",
    copy: "Build OpenLingo with us from new languages to cultural deep dives."
  }
];

export default function App() {
  return (
    <div className="page">
      <header className="hero">
        <div className="hero-content">
          <div className="badge">Open-source language learning</div>
          <h1>Learn boldly with OpenLingo</h1>
          <p>
            Modern, community-built lessons for English, Chinese, Portuguese, Italian, and Spanish.
            Track progress seamlessly across web and mobile, and contribute new learning journeys for
            everyone.
          </p>
          <div className="cta-group">
            <button className="button">Start practicing</button>
            <button className="button secondary">Explore the project</button>
          </div>
        </div>
        <div className="image-card" aria-label="Progress snapshot">
          <strong style={{ fontSize: "1.1rem" }}>Today&apos;s snapshot</strong>
          <div style={{ display: "grid", gap: "0.75rem" }}>
            {progressOverview.slice(0, 2).map((progress) => (
              <div key={progress.language} style={{ display: "flex", justifyContent: "space-between" }}>
                <span>{languageLabels[progress.language]}</span>
                <span>{progress.streak}-day streak</span>
              </div>
            ))}
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: "68%" }} />
          </div>
          <small style={{ color: "#475467" }}>
            Keep the momentum. New speaking drills unlock after today&apos;s session.
          </small>
        </div>
      </header>

      <main>
        <section className="section" aria-labelledby="why-openlingo">
          <h2 id="why-openlingo">Built for motivated learners</h2>
          <p className="section-lead">
            Human-centered design, crafted with the community. Contribute new lessons, sharpen content,
            and help learners around the world.
          </p>
          <div className="card-grid">
            {pillars.map((pillar) => (
              <article className="card" key={pillar.title}>
                <h3>{pillar.title}</h3>
                <p>{pillar.copy}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="progress-overview">
          <h2 id="progress-overview">Progress that follows you</h2>
          <p className="section-lead">
            Sync streaks, xp, and lesson history between mobile and web. Everything updates in real
            time as you practice.
          </p>
          <div className="card-grid">
            {progressOverview.map((progress) => (
              <ProgressCard key={progress.language} progress={progress} />
            ))}
          </div>
        </section>

        <section className="section" aria-labelledby="featured-lessons">
          <h2 id="featured-lessons">Featured lesson paths</h2>
          <p className="section-lead">
            Jump into curated tracks for the languages you care about. Expand with community-created
            lessons and culture packs.
          </p>
          <div className="card-grid">
            {lessonCatalog.map((lesson) => (
              <LessonCard key={lesson.id} lesson={lesson} />
            ))}
          </div>
        </section>

        <DailyChallenge />
      </main>

      <footer className="footer">
        Made with curiosity and care. Join the OpenLingo community to add new languages, sharpen
        exercises, or share feedback.
      </footer>
    </div>
  );
}
