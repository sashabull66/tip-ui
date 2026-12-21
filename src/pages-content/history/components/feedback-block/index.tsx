import { Button } from '@alfalab/core-components/button';
import { Gap } from '@alfalab/core-components/gap';
import { Typography } from '@alfalab/core-components/typography';

import { copyText } from '../../utils';

import styles from './index.module.scss';

type Props = {
  title: string;
  text: string;
};

export const FeedbackBlock = ({ title, text }: Props) => (
  <div className={styles.feedbackBlock}>
    <div className={styles.header}>
      <Typography.Text view='primary-small' weight='bold'>
        {title}
      </Typography.Text>
      <Button view='ghost' size='xxs' onClick={() => copyText(text)}>
        Скопировать
      </Button>
    </div>
    <Gap size='s' />
    <pre className={styles.text}>{text}</pre>
  </div>
);
