import { useRouter } from 'next/router';

import styles from './index.module.css';

type Props = {
  templates: {
    title: string;
    link: string;
  }[];
};

export const InstructionList = ({ templates }: Props) => {
  const router = useRouter();

  const handleClick = (link: string) => () => {
    router.push(`/instructions/${link}`);
  };

  return (
    <div className={styles.wrapper}>
      {templates.map(({ title, link }) => (
        <div key={link} className={styles.title} onClick={handleClick(link)}>
          {title}
        </div>
      ))}
    </div>
  );
};
