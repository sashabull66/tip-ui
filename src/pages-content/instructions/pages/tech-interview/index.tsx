import { Fragment } from 'react';

import { Gap } from '@alfalab/core-components/gap';
import { List } from '@alfalab/core-components/list';
import { Typography } from '@alfalab/core-components/typography';

import instructions from '../../../../shared/instructions/instructions.json';

export const TechInterviewPageContent = () => {
  return (
    <>
      <Typography.Title tag='h2'>
        Инструкция по проведению тех. интервью
      </Typography.Title>
      <Gap size='xl' />
      {instructions.map((instruction, index) => (
        <Fragment key={instruction.title}>
          <Typography.Title tag='h5' view='small' id={`section-${index}`}>
            {instruction.title}
          </Typography.Title>
          <Gap size='s' />
          <Typography.Text tag='p'>{instruction.description}</Typography.Text>
          {instruction && (
            <List tag='ul' marker='•'>
              {instruction.list?.map((item) => (
                <List.Item key={item}> {item}</List.Item>
              ))}
            </List>
          )}
          <Gap size='s' />
          <Typography.Text tag='p'>
            {instruction?.descriptionList}
          </Typography.Text>
        </Fragment>
      ))}
    </>
  );
};
