import { ReactNode } from 'react';
import Link from 'next/link';
import cn from 'classnames';

import { Gap } from '@alfalab/core-components/gap';
import { Typography } from '@alfalab/core-components/typography';

import { useSession } from 'hooks/use-session';

import { Logo } from './components/logo';

import styles from './index.module.scss';

type Props = {
  children: ReactNode;
};

export const WrapperPage = ({ children }: Props) => {
  const { isAdmin } = useSession();

  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.navContainer}>
          <div className={styles.logoContainer}>
            <Link href='/'>
              <Logo />
            </Link>
          </div>
          <ul className={styles.navList}>
            <li>
              <Link className={styles.link} href='/instructions'>
                Инструкции
              </Link>
            </li>
            <li>
              <Link className={styles.link} href='/questions'>
                Вопросы
              </Link>
            </li>
            <li>
              {isAdmin && (
                <Link className={styles.link} href='/history'>
                  Заметки
                </Link>
              )}
            </li>
            <li>
              {isAdmin && (
                <Link className={styles.link} href='/new-task'>
                  Добавить вопрос
                </Link>
              )}
            </li>
          </ul>
        </div>
      </nav>
      <div className={styles.wrapper}>
        <div className={cn(styles.content)}>
          <div className={styles.mainContent}>{children}</div>
        </div>
      </div>
      <footer className={styles.footer}>
        <Typography.Text>Полезные ссылки:</Typography.Text>
        <Gap size='m' />
        <Link
          className={styles.footerLink}
          target='_blank'
          href='https://code.yandex-team.ru/'
        >
          Яндекс код
        </Link>
      </footer>
    </>
  );
};
