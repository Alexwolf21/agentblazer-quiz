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
    <div className="space-y-4 sm:space-y-6">
      {/* Summary Card */}
      <div className="rounded-2xl border border-[#E3E6E0] bg-white p-5 text-center shadow-xs sm:p-10">
        <div className="mx-auto mb-3.5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF3EE] text-[#2E5A4C] sm:mb-4 sm:h-14 sm:w-14">
          <Award className="h-6 w-6 sm:h-7 sm:w-7" />
        </div>
        <h2 className="text-xl font-semibold text-[#1F2937] sm:text-2xl">Quiz Results</h2>
        <p className="mt-1 text-xs text-[#6B7280] sm:text-sm">
          Agentforce Specialist Certification Practice
        </p>

        <div className="mx-auto mt-5 grid max-w-xl grid-cols-3 gap-2 sm:mt-6 sm:gap-4">
          <div className="rounded-xl border border-[#ECEEE9] bg-[#FAFBF9] p-3 sm:p-4">
            <div className="text-[11px] font-medium text-[#6B7280] sm:text-xs">Score</div>
            <div className="mt-1 text-lg font-semibold text-[#2E5A4C] sm:text-2xl">
              {totalCorrect}/{totalQuestions}
            </div>
            <div className="mt-0.5 text-[11px] text-[#6B7280] sm:text-xs">
              {overallPercent}% overall
            </div>
          </div>

          <div className="rounded-xl border border-[#ECEEE9] bg-[#FAFBF9] p-3 sm:p-4">
            <div className="text-[11px] font-medium text-[#6B7280] sm:text-xs">Attempted</div>
            <div className="mt-1 text-lg font-semibold text-[#1F2937] sm:text-2xl">
              {totalAttempted}/{totalQuestions}
            </div>
            <div className="mt-0.5 text-[11px] text-[#6B7280] sm:text-xs">questions</div>
          </div>

          <div className="rounded-xl border border-[#ECEEE9] bg-[#FAFBF9] p-3 sm:p-4">
            <div className="text-[11px] font-medium text-[#6B7280] sm:text-xs">Accuracy</div>
            <div className="mt-1 text-lg font-semibold text-[#22A06B] sm:text-2xl">
              {attemptedPercent}%
            </div>
            <div className="mt-0.5 text-[11px] text-[#6B7280] sm:text-xs">of attempted</div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-2.5 sm:mt-7 sm:flex-row sm:justify-center sm:gap-3">
          <button
            type="button"
            onClick={onReturnToQuiz}
            className="inline-flex min-h-[44px] w-full touch-manipulation cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#DCE0D8] bg-white px-5 py-2.5 text-sm font-medium text-[#374151] transition-colors hover:bg-[#F5F6F3] sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" />
            Review Questions
          </button>
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex min-h-[44px] w-full touch-manipulation cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#2E5A4C] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#24483D] sm:w-auto"
          >
            <RotateCcw className="h-4 w-4" />
            Restart Quiz
          </button>
        </div>
      </div>

      {/* Section Breakdown */}
      <div className="rounded-2xl border border-[#E3E6E0] bg-white p-4 shadow-xs sm:p-8">
        <h3 className="mb-3.5 text-sm font-semibold text-[#1F2937] sm:mb-4 sm:text-base">
          Performance by Exam Section
        </h3>
        <div className="space-y-3 sm:space-y-4">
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
                className="rounded-xl border border-[#ECEEE9] bg-[#FAFBF9] p-3.5 sm:p-4"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-medium text-[#1F2937] sm:text-sm">
                      {sec.name}
                    </span>
                    <span className="rounded-md bg-[#EFF3EE] px-2 py-0.5 text-[11px] font-medium text-[#2E5A4C] sm:text-xs">
                      {sec.weight}% weight
                    </span>
                  </div>
                  <div className="text-[11px] font-medium text-[#4B5563] sm:text-xs">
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
