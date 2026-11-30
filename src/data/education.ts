import type { Localized } from '@/data/localized';

export type EducationEntry = {
  id: string;
  school: Localized<string>;
  /** Abbreviation for tight spots such as the home page stats. */
  shortName: Localized<string>;
  degree: Localized<string>;
  start: string;
  end?: string;
  grade?: Localized<string>;
};

export const education: EducationEntry[] = [
  {
    id: 'agu-bsc',
    school: { en: 'Abdullah Gül University', tr: 'Abdullah Gül Üniversitesi' },
    shortName: { en: 'AGU', tr: 'AGÜ' },
    degree: { en: 'B.S. Computer Engineering', tr: 'Lisans, Bilgisayar Mühendisliği' },
    start: '2021-09',
    end: '2025-08',
    grade: { en: 'CGPA 3.19 / 4.00', tr: 'AGNO 3,19 / 4,00' },
  },
];
