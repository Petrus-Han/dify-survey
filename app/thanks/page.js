import Image from "next/image";
import Link from "next/link";

export default function ThanksPage() {
  return (
    <main className="shell">
      <header className="topbar">
        <Link className="logo" href="https://dify.ai" target="_blank">
          <Image src="/dify-logo.svg" alt="Dify" width={58} height={26} priority />
        </Link>
      </header>

      <section className="single-column">
        <div className="card">
          <div className="eyebrow">Completed</div>
          <h1>问卷已提交</h1>
          <p className="lead compact">
            感谢填写。后续课程会根据整体结果调整讲解深度、实操比例和 Skill 部分的力度。
          </p>

          <div className="button-row">
            <Link className="secondary-button" href="/">
              继续填写首页
            </Link>
            <Link className="text-link" href="/stats">查看统计</Link>
          </div>
        </div>
      </section>

      <footer className="footer">
        <a href="https://dify.ai" target="_blank" rel="noreferrer">
          https://dify.ai
        </a>
      </footer>
    </main>
  );
}
