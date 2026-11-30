import type { Localized } from '@/data/localized';

export type SkillGroup = {
  id: string;
  label: Localized<string>;
  items: string[];
};

// Grouped so the About page reads as a stack, not a tag cloud. Order matters: it is
// the order shown on the page.
export const skillGroups: SkillGroup[] = [
  {
    id: 'frontend',
    label: { en: 'Frontend', tr: 'Frontend' },
    items: ['TypeScript', 'JavaScript', 'React', 'Tailwind CSS', 'HTML/CSS'],
  },
  {
    id: 'backend',
    label: { en: 'Backend & data', tr: 'Backend ve veri' },
    items: ['C#', 'ASP.NET MVC', 'Entity Framework', 'Node.js', 'Express.js', 'REST APIs', 'SQL Server', 'MySQL'],
  },
  {
    id: 'mobile',
    label: { en: 'Mobile', tr: 'Mobil' },
    items: ['Flutter', 'Dart', 'Firebase'],
  },
  {
    id: 'cloud',
    label: { en: 'Cloud & delivery', tr: 'Bulut ve yayın' },
    items: ['AWS (S3, CloudFront, Route 53)', 'GitHub Actions', 'Git'],
  },
  {
    id: 'ai',
    label: { en: 'AI & ML', tr: 'Yapay zeka ve ML' },
    items: ['Python', 'PyTorch', 'OpenCV', 'YOLOv8', 'LoRA fine-tuning'],
  },
];

export const contact = {
  email: 'karakoyunlutalha34@gmail.com',
  github: 'https://github.com/TalhaKarakoyunlu',
  linkedin: 'https://www.linkedin.com/in/talhakarakoyunlu',
};
