import { Gap } from '@alfalab/core-components/gap';
import { Typography } from '@alfalab/core-components/typography';

import styles from './index.module.scss';

export const Description = () => {
  return (
    <div className={styles.description}>
      <div className={styles.block}>
        <Typography.Title tag='h2'>Инструкция 📘</Typography.Title>
        <Gap size='2xl' />
        <Typography.Text tag='p'>
          Подробное описание процесса проведения технического интервью:
          структура, этапы, рекомендации.
        </Typography.Text>
      </div>
      <div className={styles.block}>
        <Typography.Title tag='h2'>Матрица 📊</Typography.Title>
        <Gap size='3xl' />
        <Typography.Text tag='p'>
          Унифицированная форма для оценки кандидата после интервью.
        </Typography.Text>
      </div>
      <div className={styles.block}>
        <Typography.Title tag='h2'>Вопросы❓</Typography.Title>
        <Gap size='2xl' />
        <Typography.Text tag='p'>
          Подборка вопросов, которые можно использовать на интервью. Разбито по
          темам и ответами.
        </Typography.Text>
      </div>
    </div>
  );
};
