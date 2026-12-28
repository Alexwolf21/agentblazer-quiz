import type { ExamSection, SectionMeta } from './types';

export const SECTIONS: SectionMeta[] = [
  {
    name: 'Prompt Engineering',
    weight: 20,
    questionIds: [
      2, 10, 18, 19, 21, 27, 31, 35, 38, 43, 53, 57, 64, 65, 67, 76, 80, 92,
      93, 96, 99, 103, 106, 112, 113, 117, 119, 127, 128, 130, 133,
    ],
  },
  {
    name: 'Data 360 Fundamentals',
    weight: 20,
    questionIds: [
      9, 22, 39, 40, 44, 49, 51, 54, 55, 58, 59, 66, 75, 79, 85, 86, 87, 90,
      97, 100, 109, 124, 126, 134,
    ],
  },
  {
    name: 'AI Agents',
    weight: 35,
    questionIds: [
      3, 6, 7, 8, 11, 12, 13, 16, 17, 20, 24, 25, 26, 29, 30, 32, 33, 34, 42,
      45, 46, 48, 50, 60, 61, 68, 70, 71, 73, 77, 82, 89, 91, 95, 98, 104, 105,
      110, 111, 116, 118, 121, 122, 123, 131, 132,
    ],
  },
  {
    name: 'Testing, Deployment, and Maintenance',
    weight: 10,
    questionIds: [
      15, 23, 36, 37, 47, 62, 72, 74, 81, 83, 84, 108, 115, 125, 129, 135,
    ],
  },
  {
    name: 'Governance and Observability',
    weight: 10,
    questionIds: [1, 14, 28, 52, 69, 88, 94, 101, 102, 107, 114, 120],
  },
  {
    name: 'Multi-Agent Orchestration',
    weight: 5,
    questionIds: [4, 5, 41, 56, 63, 78],
  },
];

export const SECTION_BY_QUESTION_ID: Record<number, ExamSection> =
  SECTIONS.reduce(
    (acc, sec) => {
      for (const qId of sec.questionIds) {
        acc[qId] = sec.name;
      }
      return acc;
    },
    {} as Record<number, ExamSection>,
  );
