export enum ProjectCategory {
  ALL = 'All',
  GAME = 'Games',
  SAAS = 'SaaS',
  DATA = 'Data Apps',
  TOOL = 'Tool Builders'
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: ProjectCategory;
  revenue: string;
  techStack: string[];
  color: 'pink' | 'lime' | 'cyan' | 'navy';
  imageUrl: string;
}

export interface NavLink {
  label: string;
  href: string;
}

export type ViewType = 'home' | 'freebie' | 'course';

export interface Lesson {
  id: string;
  title: string;
  duration: string;
  isLocked: boolean;
  isCompleted: boolean;
}

export interface Module {
  id: string;
  title: string;
  lessons: Lesson[];
}