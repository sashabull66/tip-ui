import { OptionShape } from '@alfalab/core-components/select/typings';

import { Task, Topic } from 'types';

export const sortByComplexity = (tasks: Task[]): Task[] => {
  const order: Record<Task['complexity'], number> = {
    easy: 1,
    medium: 2,
    hard: 3,
  };

  return tasks?.sort((a, b) => order[a.complexity] - order[b.complexity]);
};

export const optionToString = (opt: OptionShape | null | undefined) => {
  if (!opt) return '';
  const raw = (opt as any).value ?? opt.content;
  return String(raw ?? '').trim();
};

export const clean = (s: string) => s.replace(/\s+$/g, '');

export const formatTopics = (topic: string) => {
  return topic
    .replaceAll(/[^a-zA-Z\s]/g, '')
    .trim()
    .toLocaleLowerCase() as Topic;
};
