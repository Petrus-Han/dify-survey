import Link from "next/link";
import Image from "next/image";
import { listSubmissions } from "@/lib/storage";
import { questions } from "@/lib/questions";

export const dynamic = "force-dynamic";

function buildStats(submissions) {
  const singleQuestions = questions.filter((question) => question.type === "single");
  const textQuestions = questions.filter((question) => question.type === "text");
  const totalSubmissions = submissions.length;
  const averageScore =
    totalSubmissions === 0
      ? 0
      : Math.round(
          submissions.reduce((sum, submission) => sum + (submission.scoreSummary?.percent || 0), 0) /
            totalSubmissions
        );

  const scoreBuckets = [
    { label: "0-39", min: 0, max: 39, count: 0 },
    { label: "40-59", min: 40, max: 59, count: 0 },
    { label: "60-79", min: 60, max: 79, count: 0 },
    { label: "80-100", min: 80, max: 100, count: 0 }
  ];

  for (const submission of submissions) {
    const percent = submission.scoreSummary?.percent || 0;
    const bucket = scoreBuckets.find((item) => percent >= item.min && percent <= item.max);
    if (bucket) {
      bucket.count += 1;
    }
  }

  const questionStats = singleQuestions.map((question) => {
    const counts = question.options.map(() => 0);

    for (const submission of submissions) {
      const choiceIndex = submission.answers?.[question.id]?.choiceIndex;
      if (Number.isInteger(choiceIndex) && counts[choiceIndex] !== undefined) {
        counts[choiceIndex] += 1;
      }
    }

    return {
      ...question,
      counts
    };
  });

  const textResponses = textQuestions.map((question) => ({
    ...question,
    responses: submissions
      .map((submission) => submission.answers?.[question.id]?.value?.trim())
      .filter(Boolean)
      .slice()
      .reverse()
  }));

  return {
    totalSubmissions,
    averageScore,
    scoreBuckets,
    questionStats,
    textResponses
  };
}

export default async function StatsPage() {
  const submissions = await listSubmissions();
  const stats = buildStats(submissions);

  return (
    <main className="shell">
      <header className="topbar">
        <Link className="logo" href="https://dify.ai" target="_blank">
          <Image src="/dify-logo.svg" alt="Dify" width={58} height={26} priority />
        </Link>

        <div className="topbar-actions">
          <Link className="text-link" href="/">
            返回答题
          </Link>
        </div>
      </header>

      <section className="single-column">
        <div className="intro-block">
          <div className="eyebrow">Live Stats</div>
          <h1>问卷统计</h1>
          <p className="lead compact">公开展示当前提交情况，方便你直接看整体认知水平和开放问题反馈。</p>
        </div>

        <section className="stats-grid">
          <div className="summary-cell accent-cell">
            <div className="summary-label">Submissions</div>
            <div className="summary-value">{stats.totalSubmissions} 份</div>
          </div>
          <div className="summary-cell">
            <div className="summary-label">Average Score</div>
            <div className="summary-value">{stats.averageScore} / 100</div>
          </div>
        </section>

        <section className="card section-card">
          <div className="eyebrow">Score Distribution</div>
          <h2>分数分布</h2>
          <div className="distribution-list">
            {stats.scoreBuckets.map((bucket) => (
              <div className="distribution-row" key={bucket.label}>
                <div className="distribution-label">{bucket.label}</div>
                <div className="distribution-bar">
                  <div
                    className="distribution-fill"
                    style={{
                      width:
                        stats.totalSubmissions === 0
                          ? "0%"
                          : `${Math.max(6, Math.round((bucket.count / stats.totalSubmissions) * 100))}%`
                    }}
                  />
                </div>
                <div className="distribution-count">{bucket.count}</div>
              </div>
            ))}
          </div>
        </section>

        {stats.questionStats.map((question, index) => (
          <section className="card question-card" key={question.id}>
            <div className="question-meta">
              <span className="question-index">{String(index + 1).padStart(2, "0")}</span>
            </div>
            <h2>{question.prompt}</h2>
            <div className="stats-option-list">
              {question.options.map((option, optionIndex) => {
                const count = question.counts[optionIndex];
                const percent =
                  stats.totalSubmissions === 0 ? 0 : Math.round((count / stats.totalSubmissions) * 100);
                const isCorrect = question.correctIndex === optionIndex;

                return (
                  <div className={`stats-option-card${isCorrect ? " is-correct" : ""}`} key={option}>
                    <div className="stats-option-top">
                      <span>{option}</span>
                      <strong>
                        {count} 人 / {percent}%
                      </strong>
                    </div>
                    <div className="distribution-bar slim">
                      <div className="distribution-fill" style={{ width: `${Math.max(percent, 4)}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        ))}

        {stats.textResponses.map((question) => (
          <section className="card question-card" key={question.id}>
            <div className="eyebrow">Open Responses</div>
            <h2>{question.prompt}</h2>
            {question.responses.length === 0 ? (
              <p className="section-copy">暂无回答。</p>
            ) : (
              <div className="response-list">
                {question.responses.map((response, index) => (
                  <div className="response-card" key={`${question.id}-${index}`}>
                    {response}
                  </div>
                ))}
              </div>
            )}
          </section>
        ))}
      </section>

      <footer className="footer">
        <a href="https://dify.ai" target="_blank" rel="noreferrer">
          https://dify.ai
        </a>
      </footer>
    </main>
  );
}
