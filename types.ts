export enum Category {
  PLANNING = 'Planificación',
  ASSESSMENT = 'Evaluación',
  CREATIVITY = 'Creatividad',
  ADMIN = 'Administrativo',
  SPECIAL_NEEDS = 'Inclusión',
  OTHER = 'Otros'
}

export interface Prompt {
  id: string;
  title: string;
  description: string;
  content: string;
  category: Category;
  tags: string[];
  lastUsed?: Date;
}

export interface GenerateResponse {
  text: string;
  error?: string;
}