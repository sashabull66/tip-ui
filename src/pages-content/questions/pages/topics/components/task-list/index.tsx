import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { usePathname } from 'next/navigation';
import { useRouter } from 'next/router';
import cn from 'classnames';

import { setTask } from '@store/slices/tasks-slice';
import { Complexity, Task } from 'types';

import styles from './index.module.scss';

type Filter = Complexity | 'all';

const FILTERS: { label: string; value: Filter }[] = [
  { label: 'Все', value: 'all' },
  { label: 'Easy', value: 'easy' },
  { label: 'Medium', value: 'medium' },
  { label: 'Hard', value: 'hard' },
];

type Props = {
  tasks: Task[];
};

export const TaskList = ({ tasks }: Props) => {
  const router = useRouter();
  const pathname = usePathname();
  const dispatch = useDispatch();
  const [activeFilter, setActiveFilter] = useState<Filter>('all');

  const handleClick = (task: Task) => () => {
    dispatch(setTask(task));
    router.push(`${pathname}/${task.id}`);
  };

  if (!tasks) {
    return null;
  }

  const filtered =
    activeFilter === 'all'
      ? tasks
      : tasks.filter((t) => t.complexity === activeFilter);

  return (
    <>
      <div className={styles.filters}>
        {FILTERS.map(({ label, value }) => (
          <button
            key={value}
            className={cn(styles.filterBtn, {
              [styles.filterBtnActive]: activeFilter === value,
            })}
            onClick={() => setActiveFilter(value)}
          >
            {label}
          </button>
        ))}
      </div>
      <div className={styles.wrapper}>
        {filtered.map((task) => (
          <div
            key={task.id}
            className={styles.title}
            onClick={handleClick(task)}
          >
            {task.title}
            <div className={cn(styles.complexity, styles[task.complexity])}>
              {task.complexity}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};
