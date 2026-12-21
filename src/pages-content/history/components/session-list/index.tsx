import { Button } from '@alfalab/core-components/button';
import { Typography } from '@alfalab/core-components/typography';

import { InterviewSession } from '@store/slices/history-slice';

import {
  BLOCKS,
  MAX_SCORE,
  SCORE_LABELS,
  SOFT_SCORE_LABELS,
} from '../../constants';

import styles from './index.module.scss';

type Props = {
  sessions: InterviewSession[];
  onRemove: (id: string) => void;
};

const scoreKey = (key: string) => `${key}Score` as keyof InterviewSession;

const noteKey = (key: string) => `${key}Notes` as keyof InterviewSession;

export const SessionList = ({ sessions, onRemove }: Props) => (
  <div className={styles.list}>
    {sessions.map((session) => {
      const total =
        (session.softSkillsScore ?? 0) +
        (session.jsScore ?? 0) +
        (session.tsScore ?? 0) +
        (session.reactScore ?? 0) +
        (session.livecodingScore ?? 0);

      return (
        <div key={session.id} className={styles.card}>
          <div className={styles.header}>
            <Typography.Text view='primary-medium' weight='bold'>
              {session.candidateName}
            </Typography.Text>
            <Typography.Text view='secondary-small' color='secondary'>
              {session.date}
            </Typography.Text>
            <Typography.Text view='secondary-small'>
              {total} / {MAX_SCORE}
            </Typography.Text>
            {session.yandexCodeUrl && (
              <a
                href={session.yandexCodeUrl}
                target='_blank'
                rel='noopener noreferrer'
                className={styles.yandexLink}
              >
                Яндекс.Код
              </a>
            )}
            <Button
              view='ghost'
              size='xxs'
              onClick={() => onRemove(session.id)}
            >
              Удалить
            </Button>
          </div>

          <div className={styles.scores}>
            {BLOCKS.map(({ key, label, isSoftSkills }) => {
              const score = session[scoreKey(key)] as number | null;
              const note = session[noteKey(key)] as string;
              const label_ =
                score === null
                  ? '—'
                  : isSoftSkills
                  ? SOFT_SCORE_LABELS[score as -1 | 0 | 1]
                  : SCORE_LABELS[score as 0 | 1 | 2];
              const colorClass =
                score === null
                  ? ''
                  : isSoftSkills
                  ? score < 0
                    ? styles.scoreBad
                    : score === 0
                    ? styles.scoreMedium
                    : styles.scoreGood
                  : score === 0
                  ? styles.scoreBad
                  : score === 1
                  ? styles.scoreMedium
                  : styles.scoreGood;

              return (
                <div key={key} className={styles.scoreItem}>
                  <span className={styles.scoreLabel}>{label}</span>
                  <span className={`${styles.scoreValue} ${colorClass}`}>
                    {label_}
                  </span>
                  {note && <span className={styles.scoreNote}>{note}</span>}
                </div>
              );
            })}
          </div>
        </div>
      );
    })}
  </div>
);
