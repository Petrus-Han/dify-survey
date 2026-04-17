import Image from "next/image";
import Link from "next/link";
import { questions, surveyDescription, surveyTitle } from "@/lib/questions";

export default async function HomePage({ searchParams }) {
  const resolvedSearchParams = await searchParams;
  const submitError = resolvedSearchParams?.error === "submit";

  return (
    <main className="shell">
      <header className="topbar">
        <Link className="logo" href="https://dify.ai" target="_blank">
          <Image src="/dify-logo.svg" alt="Dify" width={58} height={26} priority />
        </Link>

        <div className="topbar-actions">
          <Link className="text-link" href="/stats">
            查看统计
          </Link>
        </div>
      </header>

      <section className="hero-grid">
        <div className="hero-copy">
          <div className="eyebrow">Internal Survey</div>
          <h1>
            AI Native 培训前
            <span className="accent">认知问卷</span>
          </h1>
          <p className="lead">
            {surveyTitle}。这是公开匿名问卷，用来判断培训前的认知基础，帮助课程聚焦在真正需要讲清和练到的地方。
          </p>

          <div className="summary-grid">
            <div className="summary-cell accent-cell">
              <div className="summary-label">Access</div>
              <div className="summary-value">公开访问，直接填写</div>
            </div>
            <div className="summary-cell">
              <div className="summary-label">Privacy</div>
              <div className="summary-value">匿名提交，不收登录信息</div>
            </div>
            <div className="summary-cell">
              <div className="summary-label">Format</div>
              <div className="summary-value">10 道核心判断 + 2 道开放题</div>
            </div>
            <div className="summary-cell">
              <div className="summary-label">Time</div>
              <div className="summary-value">预计 5 分钟完成</div>
            </div>
          </div>
        </div>

        <aside className="hero-panel">
          <div className="card">
            <div className="eyebrow">Before You Start</div>
            <h2>这份问卷会帮助培训更有针对性</h2>
            <p>{surveyDescription}</p>

            <ul className="plain-list">
              <li>判断大家对上下文窗口和 Skill 的理解程度</li>
              <li>区分“已经在用”与“真正会用”的差距</li>
              <li>决定课程是该多讲认知，还是多讲实操</li>
            </ul>
          </div>
        </aside>
      </section>

      <section className="single-column form-spacing">
        {submitError ? (
          <section className="card section-card">
            <div className="eyebrow">Submit Error</div>
            <h2>提交失败，请重试</h2>
            <p className="section-copy">
              可能是存储服务暂时不可用。请再次提交；若持续失败，请检查 Vercel 的 `BLOB_READ_WRITE_TOKEN` 配置。
            </p>
          </section>
        ) : null}

        <form className="survey-form" action="/api/submit" method="POST">
          <section className="card section-card">
            <div className="eyebrow">Section 1</div>
            <h2>基础认知判断</h2>
            <p className="section-copy">这部分会自动计分，用来判断培训前的认知基础和课程深浅。</p>
          </section>

          {questions.map((question, index) => (
            <section className="card question-card" key={question.id}>
              {question.id === "q11" ? (
                <div className="section-divider">
                  <div className="eyebrow">Section 2</div>
                  <h2>开放问题</h2>
                  <p className="section-copy">
                    这部分不计分，主要收集大家在 AI 协作中遇到的真实问题，以及希望获得的支持。
                  </p>
                </div>
              ) : null}

              <div className="question-meta">
                <span className="question-index">{String(index + 1).padStart(2, "0")}</span>
                {question.type === "text" && question.optional ? (
                  <span className="optional-badge">Optional</span>
                ) : null}
              </div>

              <h2>{question.prompt}</h2>

              {question.type === "single" ? (
                <div className="option-list">
                  {question.options.map((option, optionIndex) => (
                    <label className="option-card" key={option}>
                      <input type="radio" name={question.id} value={String(optionIndex)} required />
                      <span>{option}</span>
                    </label>
                  ))}
                </div>
              ) : (
                <textarea
                  className="text-answer"
                  name={question.id}
                  rows={4}
                  placeholder={question.placeholder}
                />
              )}
            </section>
          ))}

          <div className="submit-bar">
            <p>提交后会直接展示你的得分、正确答案和解释，同时你也可以查看统计页。</p>
            <button className="primary-button" type="submit">
              匿名提交问卷
            </button>
          </div>
        </form>
      </section>

      <footer className="footer">
        <a href="https://dify.ai" target="_blank" rel="noreferrer">
          https://dify.ai
        </a>
      </footer>
    </main>
  );
}
