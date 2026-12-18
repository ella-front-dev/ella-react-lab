'use client';

import { useEffect } from 'react';

import { GtmIframe } from 'sample-lib-components';
import { loadGtmScript } from 'sample-lib-utils';

export function GtmIframeLoader() {
  useEffect(() => {
    loadGtmScript();
  }, []);

  return <GtmIframe />;
}
