import { Fragment } from 'react';

import { Typography } from '@alfalab/core-components/typography';

import styles from './styles.module.scss';

export const ErrorBoundaryFallback = () => (
  <Fragment>
    <div className={styles.componentContent}>
      <Typography.Title className={styles.contentTitle} tag='h1' view='large'>
        Что-то пошло не так
      </Typography.Title>
      <Typography.Text>
        Пожалуйста, перезагрузите страницу и попробуйте снова
      </Typography.Text>
    </div>
  </Fragment>
);
