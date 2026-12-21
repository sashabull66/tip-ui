import { Typography } from '@alfalab/core-components/typography';

import styles from './index.module.scss';

export const Preview = () => {
  return (
    <div className={styles.preview}>
      <Typography.Text tag='p' view='primary-large'>
        <b>Tech Interview Platform</b>— внутренняя платформа, созданная для
        упрощения и стандартизации технических интервью фронтенд-разработчиков.
      </Typography.Text>
      <Typography.Text tag='p' view='primary-large' weight='medium'>
        Она обеспечивает единый подход ко всем этапам интервью: от подготовки и
        выбора актуальных вопросов — до финальной оценки кандидата.
      </Typography.Text>
      <Typography.Text tag='p' view='primary-large' weight='medium'>
        Платформа помогает интервьюверам принимать более взвешенные и
        объективные решения, снижая вероятность субъективности и разрознённости
        в процессе найма.
      </Typography.Text>
    </div>
  );
};
