import { useMemo, useState } from 'react';
import {
  BookOpen,
  CheckSquare,
  Filter,
  Grid3X3,
  RotateCcw,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { QuestionCard } from './components/QuestionCard';
import { QuestionNavigator } from './components/QuestionNavigator';
import { ResultsView } from './components/ResultsView';
import { QUESTIONS } from './data/questions';
import { SECTIONS } from './data/sections';
import type { ExamSection, OptionKey } from './data/types';
import {
  playCompletionTune,
  playCorrectTune,
  playIncorrectTune,
} from './utils/sound';

type ActiveTab = 'quiz' | 'navigator' | 'results';
type SectionFilter = 'All' | ExamSection;

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('quiz');
  const [sectionFilter, setSectionFilter] = useState<SectionFilter>('All');
  const [currentQuestionId, setCurrentQuestionId] = useState<number>(QUESTIONS[0].id);

  // In-memory quiz state: selected options & submitted question IDs
  const [answers, setAnswers] = useState<Record<number, OptionKey>>({});
  const [submittedIds, setSubmittedIds] = useState<Set<number>>(() => new Set());
  const [muted, setMuted] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  const filteredQuestions = useMemo(() => {
    if (sectionFilter === 'All') return QUESTIONS;
    return QUESTIONS.filter((q) => q.section === sectionFilter);
  }, [sectionFilter]);

  const currentIndex = useMemo(() => {
    const idx = filteredQuestions.findIndex((q) => q.id === currentQuestionId);
    return idx >= 0 ? idx : 0;
  }, [filteredQuestions, currentQuestionId]);

  const currentQuestion = filteredQuestions[currentIndex] ?? filteredQuestions[0];

  const totalAttempted = submittedIds.size;
  const sectionAttempted = useMemo(
    () => filteredQuestions.filter((q) => submittedIds.has(q.id)).length,
    [filteredQuestions, submittedIds],
  );

  const handleSectionChange = (nextSection: SectionFilter) => {
    setSectionFilter(nextSection);
    const nextList =
      nextSection === 'All'
        ? QUESTIONS
        : QUESTIONS.filter((q) => q.section === nextSection);

    if (nextList.length > 0 && !nextList.some((q) => q.id === currentQuestionId)) {
      setCurrentQuestionId(nextList[0].id);
    }
  };

  const handleSelectOption = (option: OptionKey) => {
    if (!currentQuestion || submittedIds.has(currentQuestion.id)) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: option }));
  };

  const handleSubmitAnswer = () => {
    if (!currentQuestion) return;
    const chosen = answers[currentQuestion.id];
    if (!chosen || submittedIds.has(currentQuestion.id)) return;

    setSubmittedIds((prev) => {
      const next = new Set(prev);
      next.add(currentQuestion.id);
      return next;
    });

    if (chosen === currentQuestion.correctAnswer) {
      playCorrectTune(muted);
    } else {
      playIncorrectTune(muted);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentQuestionId(filteredQuestions[currentIndex - 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleNext = () => {
    if (currentIndex < filteredQuestions.length - 1) {
      setCurrentQuestionId(filteredQuestions[currentIndex + 1].id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleFinish = () => {
    playCompletionTune(muted);
    setActiveTab('results');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRestart = () => {
    setAnswers({});
    setSubmittedIds(new Set());
    setSectionFilter('All');
    setCurrentQuestionId(QUESTIONS[0].id);
    setConfirmReset(false);
    setActiveTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestReset = () => {
    if (totalAttempted === 0 && Object.keys(answers).length === 0) {
      handleRestart();
      return;
    }
    setConfirmReset(true);
  };

  const handleJumpToQuestion = (questionId: number) => {
    setCurrentQuestionId(questionId);
    setActiveTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const progressPercent = Math.round((totalAttempted / QUESTIONS.length) * 100);

  return (
    <div className="min-h-screen bg-[#F6F7F4] text-[#1F2937]">
      {/* Top Navigation & Tracker */}
      <header className="sticky top-0 z-20 border-b border-[#E3E6E0] bg-[#FAFBF9]/95 backdrop-blur-xs">
        <div className="mx-auto max-w-4xl px-3.5 py-2.5 sm:px-6 sm:py-3.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-8.5 w-8.5 shrink-0 items-center justify-center rounded-xl bg-[#2E5A4C] text-white sm:h-9 sm:w-9">
                <BookOpen className="h-4 w-4" />
              </div>
              <div className="min-w-0">
                <h1 className="truncate text-sm font-semibold tracking-tight text-[#1F2937] sm:text-base">
                  Agentforce Specialist
                </h1>
                <p className="hidden text-xs text-[#6B7280] sm:block">
                  Certification Practice Quiz
                </p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
              {/* Attempted Tracker */}
              <div
                className="flex items-center gap-1.5 rounded-xl border border-[#DCE0D8] bg-white px-2.5 py-1.5 text-xs font-medium text-[#374151] sm:gap-2 sm:px-3"
                title="Attempted questions"
              >
                <CheckSquare className="h-3.5 w-3.5 shrink-0 text-[#22A06B]" />
                <span className="whitespace-nowrap">
                  <span className="hidden sm:inline">Attempted: </span>
                  <strong className="font-semibold text-[#1F2937]">
                    {totalAttempted}/{QUESTIONS.length}
                  </strong>
                </span>
                {sectionFilter !== 'All' && (
                  <span className="hidden border-l border-[#E5E7EB] pl-2 text-[#6B7280] sm:inline">
                    Section: {sectionAttempted}/{filteredQuestions.length}
                  </span>
                )}
              </div>

              {/* Sound Toggle */}
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? 'Unmute soothing sounds' : 'Mute soothing sounds'}
                title={muted ? 'Unmute feedback tune' : 'Mute feedback tune'}
                className="flex h-9 w-9 touch-manipulation cursor-pointer items-center justify-center rounded-xl border border-[#DCE0D8] bg-white text-[#4B5563] transition-colors hover:bg-[#F1F3EE]"
              >
                {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
              </button>

              {/* Reset Quiz */}
              {activeTab !== 'results' && (
                <button
                  type="button"
                  onClick={handleRequestReset}
                  aria-label="Reset quiz"
                  title="Reset quiz"
                  className="flex h-9 touch-manipulation cursor-pointer items-center justify-center gap-1.5 rounded-xl border border-[#DCE0D8] bg-white px-2.5 text-xs font-medium text-[#4B5563] transition-colors hover:bg-[#F1F3EE] sm:px-3"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">Reset</span>
                </button>
              )}

              {/* Finish / Results shortcut */}
              {activeTab !== 'results' && (
                <button
                  type="button"
                  onClick={handleFinish}
                  className="h-9 touch-manipulation cursor-pointer rounded-xl border border-[#DCE0D8] bg-white px-3 text-xs font-medium text-[#2E5A4C] transition-colors hover:bg-[#EFF3EE]"
                >
                  Finish
                </button>
              )}
            </div>
          </div>

          {/* Subtle progress bar + mobile section counter */}
          <div className="mt-2.5 flex items-center gap-2.5">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#E5E7EB]">
              <div
                className="h-full rounded-full bg-[#22A06B] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            {sectionFilter !== 'All' && (
              <span className="shrink-0 text-[11px] font-medium text-[#6B7280] sm:hidden">
                Sec: {sectionAttempted}/{filteredQuestions.length}
              </span>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-3.5 pt-4 pb-24 sm:px-6 sm:py-8">
        {/* Inline Reset Confirmation */}
        {confirmReset && (
          <div
            role="alertdialog"
            aria-label="Confirm quiz reset"
            className="mb-4 flex flex-col gap-3 rounded-2xl border border-[#F3D2CE] bg-[#FEF6F5] p-4 sm:mb-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <p className="text-sm font-medium text-[#7F1D1D]">
              Reset all progress and clear your {totalAttempted} attempted{' '}
              {totalAttempted === 1 ? 'answer' : 'answers'}?
            </p>
            <div className="flex items-center gap-2 self-end sm:self-auto">
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-[38px] touch-manipulation cursor-pointer rounded-xl border border-[#DCE0D8] bg-white px-3.5 text-xs font-medium text-[#374151] transition-colors hover:bg-[#F5F6F3]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleRestart}
                className="min-h-[38px] touch-manipulation cursor-pointer rounded-xl bg-[#C2594B] px-3.5 text-xs font-medium text-white transition-colors hover:bg-[#A8483B]"
              >
                Reset Quiz
              </button>
            </div>
          </div>
        )}

        {/* Controls Bar: Tabs + Section Filter */}
        {activeTab !== 'results' && (
          <div className="mb-4 flex flex-col gap-2.5 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
            {/* View Tabs */}
            <div className="grid grid-cols-2 rounded-xl border border-[#DCE0D8] bg-white p-1 sm:inline-flex">
              <button
                type="button"
                onClick={() => setActiveTab('quiz')}
                className={`inline-flex min-h-[40px] touch-manipulation cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors sm:min-h-0 sm:px-3.5 ${
                  activeTab === 'quiz'
                    ? 'bg-[#2E5A4C] text-white'
                    : 'text-[#4B5563] hover:text-[#1F2937]'
                }`}
              >
                <BookOpen className="h-3.5 w-3.5 shrink-0" />
                <span>Quiz</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('navigator')}
                className={`inline-flex min-h-[40px] touch-manipulation cursor-pointer items-center justify-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium transition-colors sm:min-h-0 sm:px-3.5 ${
                  activeTab === 'navigator'
                    ? 'bg-[#2E5A4C] text-white'
                    : 'text-[#4B5563] hover:text-[#1F2937]'
                }`}
              >
                <Grid3X3 className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">
                  Numbers ({filteredQuestions.length})
                </span>
              </button>
            </div>

            {/* Section Filter */}
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 shrink-0 text-[#6B7280]" />
              <select
                aria-label="Filter by exam section"
                value={sectionFilter}
                onChange={(e) => handleSectionChange(e.target.value as SectionFilter)}
                className="min-h-[42px] w-full cursor-pointer rounded-xl border border-[#DCE0D8] bg-white px-3 py-2 text-sm font-medium text-[#374151] outline-none transition-colors focus:border-[#2E5A4C] sm:min-h-0 sm:w-auto"
              >
                <option value="All">All Sections ({QUESTIONS.length})</option>
                {SECTIONS.map((sec) => (
                  <option key={sec.name} value={sec.name}>
                    {sec.name} ({sec.questionIds.length})
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Active View */}
        {activeTab === 'quiz' && currentQuestion && (
          <QuestionCard
            question={currentQuestion}
            indexInFilter={currentIndex}
            totalInFilter={filteredQuestions.length}
            selectedOption={answers[currentQuestion.id]}
            isSubmitted={submittedIds.has(currentQuestion.id)}
            onSelectOption={handleSelectOption}
            onSubmit={handleSubmitAnswer}
            onPrevious={handlePrevious}
            onNext={handleNext}
            onFinish={handleFinish}
            isFirst={currentIndex === 0}
            isLast={currentIndex === filteredQuestions.length - 1}
          />
        )}

        {activeTab === 'navigator' && (
          <QuestionNavigator
            questions={filteredQuestions}
            attemptedIds={submittedIds}
            currentQuestionId={currentQuestion?.id ?? 1}
            activeSectionLabel={
              sectionFilter === 'All' ? 'All Sections' : sectionFilter
            }
            onSelectQuestion={handleJumpToQuestion}
          />
        )}

        {activeTab === 'results' && (
          <ResultsView
            questions={QUESTIONS}
            answers={answers}
            submittedIds={submittedIds}
            onRestart={handleRestart}
            onReturnToQuiz={() => setActiveTab('quiz')}
          />
        )}
      </main>
    </div>
  );
}

export default App;
