import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { usePathname, useRouter } from 'next/navigation';

import { Accordion } from '@alfalab/core-components/accordion';
import { ActionButton } from '@alfalab/core-components/action-button';
import { Gap } from '@alfalab/core-components/gap';
import { Markdown } from '@alfalab/core-components/markdown';
import { Toast } from '@alfalab/core-components/toast';
import { Typography } from '@alfalab/core-components/typography';
import { CopyLineMIcon } from '@alfalab/icons-glyph/CopyLineMIcon';

import Editor from '@monaco-editor/react';
import { RootState } from '@store/index';
import { setTask } from '@store/slices/tasks-slice';
import { BackButton } from 'components/back-button';
import { tasks } from 'shared/questions';
import { Task, Topic } from 'types';

import styles from './index.module.scss';

export const TaskPageContant = () => {
  const [toastOpen, setToastOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const backPath = pathname?.replace(/\/\d+$/, '');

  const topic = pathname?.split('/')?.filter(Boolean)[1] as Topic;
  const taskNumber = pathname?.split('/')?.filter(Boolean)[2];

  const { description, solution, task, title, id, explanation } = useSelector(
    (state: RootState) => state.task
  );
  const dispatch = useDispatch();
  const language = topic === 'typescript' ? 'typescript' : 'javascript';
  const showAccordion = solution || explanation;

  const handleClick = () => {
    const text = task || '';

    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => setToastOpen(true));
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        document.execCommand('copy');
        setToastOpen(true);
      } catch (err) {
        console.error('Не удалось скопировать текст: ', err);
      } finally {
        document.body.removeChild(textarea);
      }
    }
  };

  const handleBack = () => {
    router.push(backPath);
  };

  useEffect(() => {
    if (topic && Number(taskNumber) !== id) {
      const currentTopic = tasks[topic] as Task[];
      const currentTask = currentTopic?.find(
        (val) => val.id === Number(taskNumber)
      ) as Task;

      dispatch(setTask(currentTask));
    }
  }, [topic, taskNumber, dispatch, id]);

  return (
    <>
      <BackButton handleClick={handleBack} />
      <Typography.Title tag='h2'>{title}</Typography.Title>
      <Gap size='s' />
      <Markdown>{description}</Markdown>
      <Gap size='xl' />
      {task && (
        <Editor defaultLanguage={language} height='40vh' defaultValue={task} />
      )}
      <Gap size='xl' />
      {showAccordion && (
        <Accordion header='Ответ на задание' className='accordion-container'>
          {solution && (
            <Editor
              defaultLanguage={language}
              height='25vh'
              defaultValue={solution}
            />
          )}
          <Gap size='xl' />
          {explanation && <Markdown>{explanation}</Markdown>}
        </Accordion>
      )}
      {task && (
        <ActionButton
          className={styles.copy}
          icon={<CopyLineMIcon />}
          view='primary'
          onClick={handleClick}
        >
          Скопировать задание
        </ActionButton>
      )}
      <Toast
        open={toastOpen}
        badge='positive-checkmark'
        title='Задание скопировано в буфер обмена'
        className={styles.toast}
        hasCloser={true}
        onClose={() => {
          setToastOpen(false);
        }}
        autoCloseDelay={1500}
      />
    </>
  );
};
