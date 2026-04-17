import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { getAppUrl } from "@/lib/app-url";
import { questions } from "@/lib/questions";
import { saveSubmission } from "@/lib/storage";

function buildAnswers(formData) {
  const answers = {};

  for (const question of questions) {
    if (question.type === "single") {
      const raw = formData.get(question.id);

      if (typeof raw !== "string" || raw === "") {
        throw new Error(`Missing answer for ${question.id}`);
      }

      const choiceIndex = Number(raw);

      if (!Number.isInteger(choiceIndex) || choiceIndex < 0 || choiceIndex >= question.options.length) {
        throw new Error(`Invalid answer for ${question.id}`);
      }

      answers[question.id] = {
        type: "single",
        choiceIndex,
        choiceLabel: question.options[choiceIndex]
      };
      continue;
    }

    const raw = formData.get(question.id);
    answers[question.id] = {
      type: "text",
      value: typeof raw === "string" ? raw.trim() : ""
    };
  }

  return answers;
}

function buildScoreSummary(answers) {
  const scoredQuestions = questions.filter((question) => question.type === "single");
  const correctCount = scoredQuestions.reduce((total, question) => {
    const answer = answers[question.id];

    if (!answer) {
      return total;
    }

    return total + (answer.choiceIndex === question.correctIndex ? 1 : 0);
  }, 0);

  return {
    correctCount,
    totalCount: scoredQuestions.length,
    percent: Math.round((correctCount / scoredQuestions.length) * 100)
  };
}

export async function POST(request) {
  try {
    const formData = await request.formData();
    const answers = buildAnswers(formData);
    const submissionId = crypto.randomUUID();
    const submission = {
      id: submissionId,
      submittedAt: new Date().toISOString(),
      answers,
      scoreSummary: buildScoreSummary(answers),
      meta: {
        source: "dify-training-survey",
        version: 1
      }
    };

    await saveSubmission(submission);

    return NextResponse.redirect(new URL(`/result/${submissionId}`, getAppUrl()));
  } catch {
    return NextResponse.redirect(new URL("/?error=submit", getAppUrl()));
  }
}
