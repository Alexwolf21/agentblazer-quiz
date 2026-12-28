export type OptionKey = 'A' | 'B' | 'C';

export type ExamSection =
  | 'Prompt Engineering'
  | 'Data 360 Fundamentals'
  | 'AI Agents'
  | 'Testing, Deployment, and Maintenance'
  | 'Governance and Observability'
  | 'Multi-Agent Orchestration';

export interface Question {
  id: number;
  section: ExamSection;
  question: string;
  options: Partial<Record<OptionKey, string>>;
  correctAnswer: OptionKey;
  explanation: string;
}

export interface SectionMeta {
  name: ExamSection;
  weight: number;
  questionIds: number[];
}
