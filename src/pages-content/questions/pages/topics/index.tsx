import { usePathname, useRouter } from 'next/navigation';

import { Gap } from '@alfalab/core-components/gap';
import { Typography } from '@alfalab/core-components/typography';

import { BackButton } from 'components/back-button';
import { sortByComplexity } from 'shared/utils';
import { Task } from 'types';

import { tasks } from '../../../../shared/questions';

import { TaskList } from './components/task-list';

export const TopicsPageContent = () => {
  const router = useRouter();
  const pathname = usePathname();
  const topic = pathname?.split('/')?.filter(Boolean)[1] as keyof typeof tasks;
  const taskList = tasks[topic] as Task[];
  const sortedList = sortByComplexity(taskList);

  const handleBack = () => {
    router.push('/questions');
  };

  return (
    <>
      <BackButton handleClick={handleBack} />
      <Typography.Title tag='h2'>Вопросы</Typography.Title>
      <Gap size='xl' />
      <TaskList tasks={sortedList} />
    </>
  );
};
