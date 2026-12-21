import { ErrorBoundary } from 'react-error-boundary';
import { Provider } from 'react-redux';
import type { AppProps } from 'next/app';

import { store } from '@store/index';
import { ErrorBoundaryFallback } from 'components/error-boundary-fallback';
import { WrapperPage } from 'components/wrapper-page';

import '@styles/index.css';

function MyApp({ Component, pageProps }: AppProps) {
  return (
    <ErrorBoundary FallbackComponent={ErrorBoundaryFallback}>
      <WrapperPage>
        <Provider store={store}>
          <Component {...pageProps} />
        </Provider>
      </WrapperPage>
    </ErrorBoundary>
  );
}

export default MyApp;
