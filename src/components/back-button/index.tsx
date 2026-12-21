import { IconButton } from '@alfalab/core-components/icon-button';
import { Typography } from '@alfalab/core-components/typography';
import { ChevronLeftMediumMIcon } from '@alfalab/icons-glyph/ChevronLeftMediumMIcon';

import styles from './index.module.scss';

type Props = {
  handleClick: VoidFunction;
};

export const BackButton = ({ handleClick }: Props) => {
  return (
    <div onClick={handleClick} className={styles.back}>
      <IconButton icon={ChevronLeftMediumMIcon} />
      <Typography.Text className={styles.text} tag='p'>
        Назад
      </Typography.Text>
    </div>
  );
};
