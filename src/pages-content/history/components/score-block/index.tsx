import { Textarea } from '@alfalab/core-components/textarea';
import { Typography } from '@alfalab/core-components/typography';

import { ScoreValue, SoftScoreValue } from '@store/slices/history-slice';

import {
  BlockKey,
  SCORE_LABELS,
  SOFT_SCORE_LABELS,
  SOFT_SCORE_VALUES,
} from '../../constants';

import styles from './index.module.scss';

type Props = {
  blockKey: BlockKey;
  label: string;
  isSoftSkills?: boolean;
  score: ScoreValue | SoftScoreValue | null;
  note: string;
  showSoftWarning: boolean;
  onScore: (key: BlockKey, value: ScoreValue | SoftScoreValue) => void;
  onNote: (key: BlockKey, value: string) => void;
};

export const ScoreBlock = ({
  blockKey,
  label,
  isSoftSkills,
  score,
  note,
  showSoftWarning,
  onScore,
  onNote,
}: Props) => {
  const values = isSoftSkills ? SOFT_SCORE_VALUES : ([0, 1, 2] as ScoreValue[]);

  const getActiveStyle = (val: number) => {
    if (score !== val) return '';
    if (isSoftSkills) {
      if (val === -1) return styles.scoreBtnBad;
      if (val === 0) return styles.scoreBtnMedium;
      return styles.scoreBtnGood;
    }
    if (val === 0) return styles.scoreBtnBad;
    if (val === 1) return styles.scoreBtnMedium;
    return styles.scoreBtnGood;
  };

  return (
    <div className={styles.scoreBlock}>
      <div className={styles.label}>
        <Typography.Text view='primary-medium' weight='bold'>
          {label}
        </Typography.Text>
        {showSoftWarning && (
          <div className={styles.softWarning}>
            ⚠️ Плохие soft skills. Уверены, что хотите апрувнуть?
          </div>
        )}
      </div>

      <div className={styles.scoreBtns}>
        {values.map((val) => (
          <button
            key={val}
            onClick={() => onScore(blockKey, val)}
            className={`${styles.scoreBtn} ${getActiveStyle(val)}`}
          >
            {isSoftSkills
              ? SOFT_SCORE_LABELS[val as SoftScoreValue]
              : SCORE_LABELS[val as ScoreValue]}
          </button>
        ))}
      </div>

      <Textarea
        placeholder={`Заметки по ${label}...`}
        value={note}
        onChange={(e) => onNote(blockKey, e.target.value)}
        block={true}
        minRows={3}
        maxRows={8}
      />
    </div>
  );
};
