import type { Question } from '../data/types';

interface QuestionNavigatorProps {
  questions: Question[];
  attemptedIds: Set<number>;
  currentQuestionId: number;
  activeSectionLabel: string;
  onSelectQuestion: (questionId: number) => void;
}

export function QuestionNavigator({
  questions,
  attemptedIds,
  currentQuestionId,
  activeSectionLabel,
  onSelectQuestion,
}: QuestionNavigatorProps) {
  const attemptedInView = questions.filter((q) => attemptedIds.has(q.id)).length;

  return (
    <div className="rounded-2xl border border-[#E3E6E0] bg-white p-4 shadow-xs sm:p-8">
      <div className="mb-5 flex flex-col gap-3 border-b border-[#ECEEE9] pb-4 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-semibold text-[#1F2937] sm:text-lg">
            Question Navigator
          </h2>
          <p className="mt-0.5 text-xs text-[#6B7280] sm:text-sm">
            Showing <span className="font-medium text-[#374151]">{activeSectionLabel}</span> •{' '}
            {attemptedInView} of {questions.length} attempted
          </p>
        </div>

        {/* Color Legend */}
        <div className="flex flex-wrap items-center gap-3.5 text-xs font-medium text-[#4B5563] sm:gap-4">
          <div className="flex items-center gap-1.5">
            <span className="h-3.5 w-3.5 rounded-sm bg-[#22A06B]" />
            <span>Attempted</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-3.5 w-3.5 rounded-sm bg-[#E5E7EB]" />
            <span>Unattempted</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="h-3.5 w-3.5 rounded-sm border-2 border-[#1F2937] bg-white" />
            <span>Current</span>
          </div>
        </div>
      </div>

      {/* Question Number Grid */}
      <div className="grid grid-cols-5 gap-2 sm:grid-cols-9 sm:gap-2.5 md:grid-cols-11 lg:grid-cols-13">
        {questions.map((q) => {
          const isAttempted = attemptedIds.has(q.id);
          const isCurrent = q.id === currentQuestionId;

          return (
            <button
              key={q.id}
              type="button"
              onClick={() => onSelectQuestion(q.id)}
              title={`Question ${q.id} (${q.section}) — ${
                isAttempted ? 'Attempted' : 'Unattempted'
              }`}
              className={`flex h-11 touch-manipulation cursor-pointer items-center justify-center rounded-xl text-sm font-medium transition-all active:scale-95 sm:h-10 ${
                isAttempted
                  ? 'bg-[#22A06B] text-white hover:bg-[#1B8759]'
                  : 'bg-[#E5E7EB] text-[#4B5563] hover:bg-[#D1D5DB]'
              } ${isCurrent ? 'ring-2 ring-[#1F2937] ring-offset-2' : ''}`}
            >
              {q.id}
            </button>
          );
        })}
      </div>
    </div>
  );
}
