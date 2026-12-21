import { Gap } from '@alfalab/core-components/gap';
import { Typography } from '@alfalab/core-components/typography';

import templates from '../../shared/instructions/templates.json';

import { InstructionList } from './components/instruction-list';

export const InstructionsPageContent = () => {
  return (
    <>
      <Typography.Title tag='h2'>Инструкции и шаблоны</Typography.Title>
      <Gap size='xl' />
      <InstructionList templates={templates} />
    </>
  );
};
