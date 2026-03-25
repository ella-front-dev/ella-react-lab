'use client';

import { useEffect } from 'react';

import { GtmIframe } from 'sample-lib-components';
import { loadGtmScript } from 'sample-lib-utils';

export function DspGtmIframe() {
  useEffect(() => {
    loadGtmScript();
  }, []);

  return <GtmIframe />;
}
