import { Typography } from '@alfalab/core-components/typography';

import { MAX_SCORE } from '../../constants';

import styles from './index.module.scss';

type Props = {
  totalScore: number;
  passes: boolean;
  softBad: boolean;
};

export const ScoreTotal = ({ totalScore, passes, softBad }: Props) => {
  const className =
    passes && !softBad
      ? styles.pass
      : passes && softBad
      ? styles.warn
      : styles.fail;

  return (
    <div className={className}>
      <Typography.Text view='primary-medium' weight='bold'>
        Итого: {totalScore} / {MAX_SCORE}
        {' — '}
        {passes && !softBad && '✅ Соответствует требованиям'}
        {passes && softBad && '⚠️ Соответствует, но слабые Soft Skills'}
        {!passes && '❌ Не соответствует требованиям'}
      </Typography.Text>
    </div>
  );
};
