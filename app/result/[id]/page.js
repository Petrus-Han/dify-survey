import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getSubmissionById } from "@/lib/storage";
import { questions } from "@/lib/questions";

function buildSingleResultItems(submission) {
  const singleQuestions = questions.filter((question) => question.type === "single");

  return singleQuestions.map((question, index) => {
    const answer = submission.answers?.[question.id];
    const chosenIndex = Number.isInteger(answer?.choiceIndex) ? answer.choiceIndex : -1;
    const chosenLabel = chosenIndex >= 0 ? question.options[chosenIndex] : "未作答";
    const correctLabel = question.options[question.correctIndex];
    const correct = chosenIndex === question.correctIndex;

    return {
      index: index + 1,
      id: question.id,
      prompt: question.prompt,
      chosenIndex,
      correctIndex: question.correctIndex,
      chosenLabel,
      correctLabel,
      explanation: question.explanation || "",
      correct
    };
  });
}

function buildTextResultItems(submission) {
  return questions
    .filter((question) => question.type === "text")
    .map((question) => ({
      id: question.id,
      prompt: question.prompt,
      value: submission.answers?.[question.id]?.value?.trim() || ""
    }));
}

export default async function ResultPage({ params }) {
  const { id } = await params;
  const submission = await getSubmissionById(id);

  if (!submission) {
    notFound();
  }

  const singleItems = buildSingleResultItems(submission);
  const textItems = buildTextResultItems(submission);
  const score = submission.scoreSummary || { correctCount: 0, totalCount: 0, percent: 0 };

  return (
    <main className="shell">
      <header className="topbar">
        <Link className="logo" href="https://dify.ai" target="_blank">
          <Image src="/dify-logo.svg" alt="Dify" width={58} height={26} priority />
        </Link>
        <div className="topbar-actions">
          <Link className="text-link" href="/">
            再做一次
          </Link>
          <Link className="text-link" href="/stats">
            查看统计
          </Link>
        </div>
      </header>

      <section className="single-column">
        <div className="intro-block">
          <div className="eyebrow">Result</div>
          <h1>答题结果</h1>
          <p className="lead compact">
            已完成自动判分：{score.correctCount}/{score.totalCount}，总分 {score.percent}/100。
          </p>
        </div>

        <section className="stats-grid">
          <div className="summary-cell accent-cell">
            <div className="summary-label">Score</div>
            <div className="summary-value">
              {score.percent} / 100
            </div>
          </div>
          <div className="summary-cell">
            <div className="summary-label">Correct</div>
            <div className="summary-value">
              {score.correctCount} / {score.totalCount}
            </div>
          </div>
        </section>

        {singleItems.map((item) => (
          <section className="card question-card" key={item.id}>
            <div className="question-meta">
              <span className="question-index">{String(item.index).padStart(2, "0")}</span>
              <span className={`result-tag ${item.correct ? "is-right" : "is-wrong"}`}>
                {item.correct ? "正确" : "错误"}
              </span>
            </div>
            <h2>{item.prompt}</h2>

            <div className="result-block">
              <div className="result-label">你的答案</div>
              <div className={`result-value ${item.correct ? "is-right" : "is-wrong"}`}>{item.chosenLabel}</div>
            </div>

            <div className="result-block">
              <div className="result-label">正确答案</div>
              <div className="result-value is-right">{withLetter(item.correctLabel, item.correctIndex)}</div>
            </div>

            <div className="result-block">
              <div className="result-label">解释</div>
              <div className="result-explain">{item.explanation}</div>
            </div>
          </section>
        ))}

        {textItems.map((item) => (
          <section className="card question-card" key={item.id}>
            <div className="eyebrow">Open Response</div>
            <h2>{item.prompt}</h2>
            <div className="response-card">{item.value || "（未填写）"}</div>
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

function withLetter(label, index) {
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const prefix = letters[index] || "";
  return prefix ? `${prefix}. ${label}` : label;
}
