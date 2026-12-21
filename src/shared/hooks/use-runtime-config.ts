import { useEffect, useState } from 'react';

import { RuntimeConfig } from 'types';

export const useRuntimeConfig = (): RuntimeConfig | null => {
  const [config, setConfig] = useState<RuntimeConfig | null>(null);

  useEffect(() => {
    fetch('/config.json')
      .then((res) => res.json())
      .then((cfg) => {
        setConfig(cfg);
      });
  }, []);

  return config;
};
