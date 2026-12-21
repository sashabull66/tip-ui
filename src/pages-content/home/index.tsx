import { Gap } from '@alfalab/core-components/gap';

import { Audience } from './components/audience';
import { Description } from './components/description';
import { Preview } from './components/preview';

export const HomePageContent = () => {
  return (
    <>
      <Preview />
      <Gap size='5xl' />
      <Description />
      <Gap size='4xl' />
      <Audience />
    </>
  );
};
