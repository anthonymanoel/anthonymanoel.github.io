export type ThemeMode = 'dark' | 'light';
export type Language = 'en' | 'pt';

export interface LocalizedText {
  en: string;
  pt: string;
}

export interface LocalizedList {
  en: string[];
  pt: string[];
}

export interface StackGroup {
  id: string;
  title: LocalizedText;
  category: LocalizedText;
  subtitle: string;
  items: LocalizedList;
}

export interface ProjectItem {
  slug: string;
  title: string;
  kind: LocalizedText;
  role: LocalizedText;
  period: LocalizedText;
  location: LocalizedText;
  shortDescription: LocalizedText;
  techStack: string;
  tags: string[];
  image: string;
  gradient: string;
  githubUrl: string;
  overview: LocalizedText;
  highlights: LocalizedList;
  architectureNotes: LocalizedList;
  statusNote?: LocalizedText;
}
