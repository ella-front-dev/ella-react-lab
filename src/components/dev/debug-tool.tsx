'use client';

import { postLoginMethod } from 'sample-lib-api/method';
import { DebugTool } from 'sample-lib-debug';
import { setCookie } from 'sample-lib-utils';

import { APP_ENV } from '@/constants/environments';

export function DebugToolPanel() {
  return (
    <DebugTool
      envOverride={APP_ENV}
      serviceCode="dsp"
      onLogin={(_, formData) => {
        const res = postLoginMethod(Number(formData.employeeId));
        res
          .then((res) => {
            const { accessToken, refreshToken } = res.data;
            setCookie('accessToken', accessToken);
            setCookie('refreshToken', refreshToken);
          })
          .catch((err) => {
            console.log('error', err);
          });
      }}
    />
  );
}
