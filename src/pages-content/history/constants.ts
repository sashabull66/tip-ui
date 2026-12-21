import { ScoreValue, SoftScoreValue } from '@store/slices/history-slice';

export const THRESHOLD = 5;
export const MAX_SCORE = 9;

export const SCORE_LABELS: Record<ScoreValue, string> = {
  0: 'Плохо',
  1: 'Средне',
  2: 'Хорошо',
};

export const SOFT_SCORE_VALUES: SoftScoreValue[] = [-1, 0, 1];

export const SOFT_SCORE_LABELS: Record<SoftScoreValue, string> = {
  [-1]: 'Плохо',
  0: 'Средне',
  1: 'Хорошо',
};

export type BlockKey = 'softSkills' | 'js' | 'ts' | 'react' | 'livecoding';

export type Block = {
  key: BlockKey;
  label: string;
  isSoftSkills?: boolean;
};

export const BLOCKS: Block[] = [
  { key: 'softSkills', label: 'Soft Skills', isSoftSkills: true },
  { key: 'js', label: 'JavaScript' },
  { key: 'ts', label: 'TypeScript' },
  { key: 'react', label: 'React' },
  { key: 'livecoding', label: 'LiveCoding' },
];

export type Scores = {
  softSkills: SoftScoreValue | null;
  js: ScoreValue | null;
  ts: ScoreValue | null;
  react: ScoreValue | null;
  livecoding: ScoreValue | null;
};

export type Notes = Record<BlockKey, string>;

export const emptyScores = (): Scores => ({
  softSkills: null,
  js: null,
  ts: null,
  react: null,
  livecoding: null,
});

export const emptyNotes = (): Notes => ({
  softSkills: '',
  js: '',
  ts: '',
  react: '',
  livecoding: '',
});
