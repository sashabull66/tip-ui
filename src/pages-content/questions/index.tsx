import { useState } from 'react';

import { Gap } from '@alfalab/core-components/gap';
import { Input } from '@alfalab/core-components/input';
import { Typography } from '@alfalab/core-components/typography';

import { Topic } from 'types';

import topics from '../../shared/questions/topics.json';

import { QuestionList } from './components/question-list';

export const QuestionsPageContent = () => {
  const [search, setSearch] = useState('');

  const filtered = topics.filter((t) =>
    t.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Typography.Title tag='h2'>Темы для тех. интервью</Typography.Title>
      <Gap size='m' />
      <Input
        placeholder='Поиск по темам...'
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        size='s'
        block={false}
      />
      <Gap size='xl' />
      <QuestionList topics={filtered as Topic[]} />
    </>
  );
};
