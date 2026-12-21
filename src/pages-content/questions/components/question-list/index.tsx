import { useRouter } from 'next/router';

import { Topic } from 'types';

import styles from './index.module.css';

type Props = {
  topics: string[];
};

export const QuestionList = ({ topics }: Props) => {
  const router = useRouter();

  const handleClick = (topic: string) => () => {
    const link = topic
      .replaceAll(/[^a-zA-Z\s]/g, '')
      .trim()
      .toLocaleLowerCase() as Topic;

    router.push(`/questions/${link}`);
  };

  return (
    <div className={styles.wrapper}>
      {topics.map((topic) => (
        <div key={topic} className={styles.title} onClick={handleClick(topic)}>
          {topic}
        </div>
      ))}
    </div>
  );
};
