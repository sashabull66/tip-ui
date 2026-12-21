import { Gap } from '@alfalab/core-components/gap';
import { Typography } from '@alfalab/core-components/typography';

import { TaskForm } from './components/task-form';

export const NewTaskContent = () => {
  return (
    <>
      <Typography.Title tag='h2'>Добавление вопроса</Typography.Title>
      <Gap size='xl' />
      <TaskForm />
    </>
  );
};
