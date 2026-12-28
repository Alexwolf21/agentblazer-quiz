import { Award, RotateCcw, ArrowLeft } from 'lucide-react';
import { SECTIONS } from '../data/sections';
import type { OptionKey, Question } from '../data/types';

interface ResultsViewProps {
  questions: Question[];
  answers: Record<number, OptionKey>;
  submittedIds: Set<number>;
  onRestart: () => void;
  onReturnToQuiz: () => void;
}

export function ResultsView({
  questions,
  answers,
  submittedIds,
  onRestart,
  onReturnToQuiz,
}: ResultsViewProps) {
  const totalQuestions = questions.length;
  const totalAttempted = submittedIds.size;
  const totalCorrect = questions.filter(
    (q) => submittedIds.has(q.id) && answers[q.id] === q.correctAnswer,
  ).length;

  const overallPercent =
    totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;
  const attemptedPercent =
    totalAttempted > 0 ? Math.round((totalCorrect / totalAttempted) * 100) : 0;

  return (
    <div className="space-y-6">
      {/* Summary Card */}
      <div className="rounded-2xl border border-[#E3E6E0] bg-white p-6 text-center shadow-xs sm:p-10">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFF3EE] text-[#2E5A4C]">
          <Award className="h-7 w-7" />
        </div>
        <h2 className="text-2xl font-semibold text-[#1F2937]">Quiz Results</h2>
        <p className="mt-1 text-sm text-[#6B7280]">
          Agentforce Specialist Certification Practice
        </p>

        <div className="mx-auto mt-6 grid max-w-xl grid-cols-3 gap-3 sm:gap-4">
          <div className="rounded-xl border border-[#ECEEE9] bg-[#FAFBF9] p-4">
            <div className="text-xs font-medium text-[#6B7280]">Score</div>
            <div className="mt-1 text-2xl font-semibold text-[#2E5A4C]">
              {totalCorrect}/{totalQuestions}
            </div>
            <div className="mt-0.5 text-xs text-[#6B7280]">{overallPercent}% overall</div>
          </div>

          <div className="rounded-xl border border-[#ECEEE9] bg-[#FAFBF9] p-4">
            <div className="text-xs font-medium text-[#6B7280]">Attempted</div>
            <div className="mt-1 text-2xl font-semibold text-[#1F2937]">
              {totalAttempted}/{totalQuestions}
            </div>
            <div className="mt-0.5 text-xs text-[#6B7280]">questions</div>
          </div>

          <div className="rounded-xl border border-[#ECEEE9] bg-[#FAFBF9] p-4">
            <div className="text-xs font-medium text-[#6B7280]">Accuracy</div>
            <div className="mt-1 text-2xl font-semibold text-[#22A06B]">
              {attemptedPercent}%
            </div>
            <div className="mt-0.5 text-xs text-[#6B7280]">of attempted</div>
          </div>
        </div>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onReturnToQuiz}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#DCE0D8] bg-white px-5 py-2.5 text-sm font-medium text-[#374151] transition-colors hover:bg-[#F5F6F3]"
          >
            <ArrowLeft className="h-4 w-4" />
            Review Questions
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#2E5A4C] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#24483D]"
          >
            <RotateCcw className="h-4 w-4" />
            Restart Quiz
          </button>
        </div>
      </div>

      {/* Section Breakdown */}
      <div className="rounded-2xl border border-[#E3E6E0] bg-white p-6 shadow-xs sm:p-8">
        <h3 className="mb-4 text-base font-semibold text-[#1F2937]">
          Performance by Exam Section
        </h3>
        <div className="space-y-4">
          {SECTIONS.map((sec) => {
            const secQuestions = questions.filter((q) => q.section === sec.name);
            const secAttempted = secQuestions.filter((q) => submittedIds.has(q.id)).length;
            const secCorrect = secQuestions.filter(
              (q) => submittedIds.has(q.id) && answers[q.id] === q.correctAnswer,
            ).length;
            const secPercent =
              secQuestions.length > 0
                ? Math.round((secCorrect / secQuestions.length) * 100)
                : 0;

            return (
              <div
                key={sec.name}
                className="rounded-xl border border-[#ECEEE9] bg-[#FAFBF9] p-4"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-medium text-[#1F2937]">{sec.name}</span>
                    <span className="rounded-md bg-[#EFF3EE] px-2 py-0.5 text-xs font-medium text-[#2E5A4C]">
                      {sec.weight}% weight
                    </span>
                  </div>
                  <div className="text-xs font-medium text-[#4B5563]">
                    {secCorrect}/{secQuestions.length} correct ({secAttempted} attempted)
                  </div>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#E5E7EB]">
                  <div
                    className="h-full rounded-full bg-[#22A06B] transition-all duration-300"
                    style={{ width: `${secPercent}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
