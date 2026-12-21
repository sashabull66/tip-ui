import { useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import Link from 'next/link';

import { ActionButton } from '@alfalab/core-components/action-button';
import { Gap } from '@alfalab/core-components/gap';
import { List } from '@alfalab/core-components/list';
import { Toast } from '@alfalab/core-components/toast';
import { Typography } from '@alfalab/core-components/typography';
import { CopyLineMIcon } from '@alfalab/icons-glyph/CopyLineMIcon';

import { RootState } from '@store/index';
import { formatTopics } from 'shared/utils';

import styles from './index.module.scss';

export const NewTaskInfoContent = () => {
  const task = useSelector((state: RootState) => state.newTask);
  const [toast, setToast] = useState<{
    open: boolean;
    kind: 'ok' | 'err';
    title: string;
  }>({
    open: false,
    kind: 'ok',
    title: '',
  });

  const json = useMemo(
    () => (task ? JSON.stringify(task, null, 2) : ''),
    [task]
  );
  const targetPath = task?.topic
    ? `src/shared/questions/${formatTopics(task.topic)}-tasks.json`
    : 'src/shared/questions/';

  const copyJson = useMemo(() => {
    if (!task) return '';
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
    const { topic, ...rest } = task;
    return JSON.stringify(rest, null, 2);
  }, [task]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(copyJson);
      setToast({
        open: true,
        kind: 'ok',
        title: 'Данные скопированы в буфер обмена',
      });
    } catch (err) {
      setToast({
        open: true,
        kind: 'err',
        title: 'Не удалось скопировать. Скопируйте вручную.',
      });
      console.error('Ошибка при копировании текста:', err);
    }
  };

  return (
    <>
      <Typography.Title tag='h2'>
        Добавление задачи: проверка и PR
      </Typography.Title>

      <Gap size='xl' />

      <Typography.Title tag='h5' view='small'>
        1. Проверьте данные и скопируйте объект
      </Typography.Title>
      <Gap size='s' />

      {json ? (
        <pre
          className={styles.task}
          aria-label='Данные новой задачи'
          tabIndex={0}
        >
          {json}
        </pre>
      ) : (
        <Typography.Text view='secondary-small'>
          Данные задачи пока не сформированы. Заполните форму выше, чтобы
          увидеть объект.
        </Typography.Text>
      )}

      <Gap size='s' />

      <ActionButton
        className={styles.copy}
        icon={<CopyLineMIcon />}
        view='primary'
        onClick={handleCopy}
        disabled={!json}
      >
        Скопировать данные
      </ActionButton>

      <Toast
        open={toast.open}
        badge={toast.kind === 'ok' ? 'positive-checkmark' : 'negative-cross'}
        title={toast.title}
        className={styles.toast}
        hasCloser
        onClose={() => setToast((t) => ({ ...t, open: false }))}
        autoCloseDelay={1500}
      />

      <Gap size='xl' />

      <Typography.Title tag='h5' view='small'>
        2. Создайте PR в репозиторий tip-ui
      </Typography.Title>
      <Gap size='xl' />

      <List tag='ol' colorMarker='tertiary'>
        <List.Item>
          Клонируйте репозиторий:{' '}
          <Link
            target='_blank'
            href='https://git.moscow.alfaintra.net/projects/AMAD/repos/tip-ui/browse'
          >
            AMAD / repos / tip-ui
          </Link>
        </List.Item>

        <List.Item caption={targetPath}>
          Внесите изменения в JSON с задачами для интервью
        </List.Item>

        <List.Item caption='В проекте нет поддержки деплоя в фича-бранчи, деплой идёт напрямую в master'>
          Задеплойте snapshot-сборку, чтобы сразу проверить обновлённый список
          задач
        </List.Item>

        <List.Item>Создайте PR и добавьте техлидов в ревьюеры</List.Item>

        <List.Item>
          Обработайте комментарии (если будут) и выполните merge в master
        </List.Item>
      </List>
    </>
  );
};
