import React from 'react';
import Head from 'next/head';

import { HomePageContent } from '@pages-content/home';

const HomePage = () => {
  return (
    <React.Fragment>
      <Head>
        <title>Tech Interview Platform</title>
      </Head>
      <HomePageContent />
    </React.Fragment>
  );
};

export default HomePage;
