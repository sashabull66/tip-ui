export type Topic =
  | 'javascript'
  | 'typescript'
  | 'react'
  | 'web'
  | 'livecoding'
  | 'experience'
  | 'ai';

export type Complexity = 'easy' | 'medium' | 'hard';

export type Task = {
  /**
   * id - id задачи
   */
  id: number;

  /**
   * title - название задачи
   */
  title: string;

  /**
   * description - описание для задачи
   */
  description: string;

  /**
   * task - задача которую нужно предоставить кандидату
   */
  task: string;

  /**
   * solution - решение задачи (только для интервьювера)
   */
  solution?: string;

  /**
   * complexity - сложность задачи (только для интервьювера)
   */
  complexity: Complexity;

  /**
   * explanation - объяснение задачи (только для интервьювера)
   */
  explanation?: string;
};

export type RuntimeConfig = {
  NEXT_PUBLIC_KEY: string;
};
