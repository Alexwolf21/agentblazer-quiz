import { CheckCircle2, ChevronLeft, ChevronRight, XCircle } from 'lucide-react';
import type { OptionKey, Question } from '../data/types';

interface QuestionCardProps {
  question: Question;
  indexInFilter: number;
  totalInFilter: number;
  selectedOption?: OptionKey;
  isSubmitted: boolean;
  onSelectOption: (option: OptionKey) => void;
  onSubmit: () => void;
  onPrevious: () => void;
  onNext: () => void;
  onFinish: () => void;
  isFirst: boolean;
  isLast: boolean;
}

const OPTION_KEYS: OptionKey[] = ['A', 'B', 'C'];

export function QuestionCard({
  question,
  indexInFilter,
  totalInFilter,
  selectedOption,
  isSubmitted,
  onSelectOption,
  onSubmit,
  onPrevious,
  onNext,
  onFinish,
  isFirst,
  isLast,
}: QuestionCardProps) {
  const isCorrect = isSubmitted && selectedOption === question.correctAnswer;

  return (
    <>
      <div className="rounded-2xl border border-[#E3E6E0] bg-white p-4 shadow-xs sm:p-8">
        {/* Header meta */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2 sm:mb-5">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center rounded-lg bg-[#EFF3EE] px-2.5 py-1 text-xs font-semibold text-[#2E5A4C]">
              Question {question.id}
            </span>
            <span className="text-xs font-medium text-[#6B7280]">
              {indexInFilter + 1} / {totalInFilter}
            </span>
          </div>
          <span className="inline-flex max-w-full items-center truncate rounded-full border border-[#E3E6E0] bg-[#FAFBF9] px-2.5 py-1 text-[11px] font-medium text-[#4B5563] sm:px-3 sm:text-xs">
            {question.section}
          </span>
        </div>

        {/* Question text */}
        <h2 className="mb-5 whitespace-pre-line text-[15px] leading-relaxed font-medium text-[#1F2937] sm:mb-6 sm:text-lg">
          {question.question}
        </h2>

        {/* Options */}
        <div
          className="space-y-2.5 sm:space-y-3"
          role="radiogroup"
          aria-label={`Question ${question.id} options`}
        >
          {OPTION_KEYS.map((key) => {
            const text = question.options[key];
            if (!text) return null;

            const isSelected = selectedOption === key;
            const isRightOption = question.correctAnswer === key;

            let cardStyle =
              'border-[#E5E7EB] bg-[#FCFDFB] hover:border-[#B6C7BE] hover:bg-[#F5F8F5] text-[#1F2937]';
            let badgeStyle = 'border-[#D1D5DB] bg-white text-[#4B5563]';

            if (!isSubmitted && isSelected) {
              cardStyle = 'border-[#2E5A4C] bg-[#F1F6F3] text-[#1F2937] ring-1 ring-[#2E5A4C]';
              badgeStyle = 'border-[#2E5A4C] bg-[#2E5A4C] text-white';
            } else if (isSubmitted && isRightOption) {
              cardStyle = 'border-[#34A874] bg-[#ECFDF5] text-[#064E3B] ring-1 ring-[#34A874]';
              badgeStyle = 'border-[#10B981] bg-[#10B981] text-white';
            } else if (isSubmitted && isSelected && !isRightOption) {
              cardStyle = 'border-[#DC7366] bg-[#FEF2F2] text-[#7F1D1D] ring-1 ring-[#DC7366]';
              badgeStyle = 'border-[#DC7366] bg-[#DC7366] text-white';
            } else if (isSubmitted) {
              cardStyle = 'border-[#ECEEE9] bg-[#FAFBF9] text-[#6B7280] opacity-80';
            }

            return (
              <button
                key={key}
                type="button"
                disabled={isSubmitted}
                onClick={() => onSelectOption(key)}
                className={`flex min-h-[52px] w-full touch-manipulation items-start gap-3 rounded-xl border p-3.5 text-left transition-all active:scale-[0.995] sm:gap-3.5 sm:p-4 ${cardStyle} ${
                  isSubmitted ? 'cursor-default active:scale-100' : 'cursor-pointer'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border text-xs font-semibold transition-colors ${badgeStyle}`}
                >
                  {key}
                </span>
                <span className="flex-1 text-sm leading-relaxed sm:text-[15px]">{text}</span>
                {isSubmitted && isRightOption && (
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#10B981]" />
                )}
                {isSubmitted && isSelected && !isRightOption && (
                  <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#DC7366]" />
                )}
              </button>
            );
          })}
        </div>

        {/* Feedback & Explanation */}
        {isSubmitted && (
          <div
            className={`mt-5 rounded-xl border p-3.5 sm:mt-6 sm:p-5 ${
              isCorrect
                ? 'border-[#A7F3D0] bg-[#F0FDF7] text-[#065F46]'
                : 'border-[#FECACA] bg-[#FEF6F5] text-[#7F1D1D]'
            }`}
          >
            <div className="mb-1.5 flex items-center gap-2 text-sm font-semibold">
              {isCorrect ? (
                <>
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#10B981]" />
                  <span>Correct!</span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 shrink-0 text-[#DC7366]" />
                  <span>Incorrect — Correct Answer: {question.correctAnswer}</span>
                </>
              )}
            </div>
            <p className="text-sm leading-relaxed opacity-90">{question.explanation}</p>
          </div>
        )}

        {/* Desktop Actions Footer */}
        <div className="mt-7 hidden flex-wrap items-center justify-between gap-3 border-t border-[#ECEEE9] pt-5 sm:flex">
          <button
            type="button"
            onClick={onPrevious}
            disabled={isFirst}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#DCE0D8] bg-white px-4 py-2.5 text-sm font-medium text-[#374151] transition-colors hover:bg-[#F5F6F3] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </button>

          <div className="flex items-center gap-2.5">
            {!isSubmitted ? (
              <button
                type="button"
                onClick={onSubmit}
                disabled={!selectedOption}
                className="inline-flex cursor-pointer items-center rounded-xl bg-[#2E5A4C] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#24483D] disabled:cursor-not-allowed disabled:bg-[#B8C4BE]"
              >
                Submit Answer
              </button>
            ) : isLast ? (
              <button
                type="button"
                onClick={onFinish}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#2E5A4C] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#24483D]"
              >
                View Final Results
                <ChevronRight className="h-4 w-4" />
              </button>
            ) : (
              <button
                type="button"
                onClick={onNext}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#2E5A4C] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#24483D]"
              >
                Next Question
                <ChevronRight className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-[#E3E6E0] bg-[#FAFBF9]/95 px-3.5 py-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] backdrop-blur-xs sm:hidden">
        <div className="mx-auto flex max-w-4xl items-center gap-2.5">
          <button
            type="button"
            onClick={onPrevious}
            disabled={isFirst}
            aria-label="Previous question"
            className="inline-flex min-h-[44px] touch-manipulation cursor-pointer items-center justify-center gap-1 rounded-xl border border-[#DCE0D8] bg-white px-3.5 text-sm font-medium text-[#374151] transition-colors hover:bg-[#F5F6F3] disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>Prev</span>
          </button>

          {!isSubmitted ? (
            <button
              type="button"
              onClick={onSubmit}
              disabled={!selectedOption}
              className="inline-flex min-h-[44px] flex-1 touch-manipulation cursor-pointer items-center justify-center rounded-xl bg-[#2E5A4C] px-4 text-sm font-medium text-white transition-colors hover:bg-[#24483D] disabled:cursor-not-allowed disabled:bg-[#B8C4BE]"
            >
              Submit Answer
            </button>
          ) : isLast ? (
            <button
              type="button"
              onClick={onFinish}
              className="inline-flex min-h-[44px] flex-1 touch-manipulation cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#2E5A4C] px-4 text-sm font-medium text-white transition-colors hover:bg-[#24483D]"
            >
              <span>View Final Results</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={onNext}
              className="inline-flex min-h-[44px] flex-1 touch-manipulation cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#2E5A4C] px-4 text-sm font-medium text-white transition-colors hover:bg-[#24483D]"
            >
              <span>Next Question</span>
              <ChevronRight className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>
    </>
  );
}
