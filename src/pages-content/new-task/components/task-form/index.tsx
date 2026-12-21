import { ChangeEvent, FormEvent, useState } from 'react';
import { useDispatch } from 'react-redux';
import { useRouter } from 'next/router';

import { Button } from '@alfalab/core-components/button';
import { Gap } from '@alfalab/core-components/gap';
import { IconButton } from '@alfalab/core-components/icon-button';
import { Input } from '@alfalab/core-components/input';
import { Radio } from '@alfalab/core-components/radio';
import { RadioGroup } from '@alfalab/core-components/radio-group';
import { Select } from '@alfalab/core-components/select';
import {
  type OptionShape,
  type SelectProps,
} from '@alfalab/core-components/select/typings';
import { Textarea } from '@alfalab/core-components/textarea';
import { Tooltip } from '@alfalab/core-components/tooltip';
import { Typography } from '@alfalab/core-components/typography';
import { InformationCircleLineMIcon } from '@alfalab/icons-glyph/InformationCircleLineMIcon';

import { createTask } from '@store/slices/create-slice';
import { clean, optionToString } from 'shared/utils';
import { Complexity } from 'types';

import topics from '../../../../shared/questions/topics.json';

export const TaskForm = () => {
  const optionsTopics = topics.map((topic, index) => ({
    key: index.toString(),
    content: topic,
  }));

  const [selectTopic, setSelectTopic] = useState<OptionShape | null>(null);
  const [selectErrorTopic, setSelectTopicError] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [complexity, setComplexity] = useState('');
  const [complexityError, setComplexityError] = useState('');
  const [task, setTask] = useState('');
  const [solution, setSolution] = useState('');
  const [explanation, setExplanation] = useState('');

  const dispatch = useDispatch();
  const router = useRouter();

  const handleChangeSelect: SelectProps['onChange'] = ({ selected }) => {
    setSelectTopic(selected);
    setSelectTopicError(false);
  };

  const handleChangeTitle = (e: ChangeEvent<HTMLInputElement>) => {
    setTitle(e.target.value);
  };

  const handleChangeDescription = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setDescription(e.target.value);
  };

  const handleChangeComplexity = (
    _: any,
    payload: { value?: string; name?: string }
  ) => {
    if (payload.value) {
      setComplexity(payload.value);
      setComplexityError('');
    }
  };

  const handleChangeTask = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setTask(e.target.value);
  };

  const handleChangeSolution = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setSolution(e.target.value);
  };

  const handleChangeExplanation = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setExplanation(e.target.value);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!selectTopic) {
      setSelectTopicError(true);
      return;
    }

    if (!complexity) {
      setComplexityError('Выберите сложность задачи');
      return;
    }

    const payload = {
      id: Date.now(),
      title: title.trim(),
      description: clean(description),
      task: clean(task),
      solution: clean(solution),
      explanation: clean(explanation),
      complexity: complexity as Complexity,
      topic: optionToString(selectTopic),
    };

    const warnings: string[] = [];
    if (!payload.title) warnings.push('title is empty');
    if (!payload.description) warnings.push('description is empty');
    if (!payload.task) warnings.push('task is empty');
    if (!payload.solution) warnings.push('solution is empty');
    if (!payload.explanation) warnings.push('explanation is empty');
    if (warnings.length) {
      console.warn('[TaskForm] warnings:', warnings.join(', '));
    }

    dispatch(createTask(payload));

    router.push('new-task/info');
  };

  return (
    <form onSubmit={handleSubmit}>
      <Select
        options={optionsTopics}
        block
        label='Выбор темы'
        size={56}
        selected={selectTopic}
        error={
          selectErrorTopic && (
            <Typography.Text view='primary-small'>
              Необходимо выбрать тему
            </Typography.Text>
          )
        }
        onChange={handleChangeSelect}
      />
      <Gap size='l' />
      <Input
        block={true}
        label='Наименование задачи'
        labelView='inner'
        size={56}
        value={title}
        onChange={handleChangeTitle}
        required
      />
      <Gap size='l' />
      <Textarea
        block={true}
        label='Описание задачи'
        labelView='inner'
        size={72}
        value={description}
        onChange={handleChangeDescription}
        required
      />
      <Gap size='l' />
      <RadioGroup
        label='Сложность задачи'
        direction='horizontal'
        name='radioGroup'
        error={complexityError}
        onChange={handleChangeComplexity}
        value={complexity}
      >
        <Radio label='Easy' value='easy' size={24} />
        <Radio label='Medium' value='medium' size={24} />
        <Radio label='Hard' value='hard' size={24} />
      </RadioGroup>
      <Gap size='l' />
      <Textarea
        block={true}
        label='Задача - код для кандидата'
        labelView='inner'
        size={72}
        value={task}
        onChange={handleChangeTask}
      />
      <Gap size='l' />
      <Textarea
        block={true}
        label='Решение задачи - готовый код'
        labelView='inner'
        size={72}
        value={solution}
        onChange={handleChangeSolution}
        rightAddons={
          <Tooltip
            position='right'
            fallbackPlacements={['bottom', 'top']}
            trigger='click'
            content={
              <Typography.Text>
                Готовое решение задачи. Как бы вы хотели, чтобы кандидат ответил
                на него
              </Typography.Text>
            }
          >
            <IconButton
              icon={InformationCircleLineMIcon}
              size='s'
              dataTestId='icon'
            />
          </Tooltip>
        }
      />
      <Gap size='l' />
      <Textarea
        block={true}
        label='Объяснение задачи'
        labelView='inner'
        size={72}
        value={explanation}
        onChange={handleChangeExplanation}
        rightAddons={
          <Tooltip
            position='right'
            fallbackPlacements={['bottom', 'top']}
            trigger='click'
            content={
              <Typography.Text>
                Максимально подробно опишите то, как по вашему мнение должен
                ответить кандидат
              </Typography.Text>
            }
          >
            <IconButton
              icon={InformationCircleLineMIcon}
              size='s'
              dataTestId='icon'
            />
          </Tooltip>
        }
      />
      <Gap size='xl' />
      <Button view='primary' type='submit'>
        Добавить вопрос
      </Button>
    </form>
  );
};
