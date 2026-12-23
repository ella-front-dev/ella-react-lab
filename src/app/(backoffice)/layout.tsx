import { Suspense } from "react";

import type { Metadata } from "next";

import { App } from "@ella-ds/react";
import { Toaster } from "react-hot-toast";

import "@ella-ds/tokens/themes/teal.css";
import "@ella-ds/css/index.css";

import { MswInitializer } from "@/components/dev/msw-initializer";
import { GlobalLoading } from "@/components/Loading";
import { MSW_ENABLED } from "@/constants/environments";

export const metadata: Metadata = {
  title: "React Lab",
  description: "React/Next로 UI 문제를 실험하고 기록하는 연습장",
};

export default function BackofficeLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // 글꼴은 ella-ds 토큰(--eds-font-family-base)을 쓴다. 웹폰트를 내려받지 않아 오프라인에서도 빌드된다
    <html lang="ko" data-mode="light">
      <body>
        <MswInitializer isActive={MSW_ENABLED}>
          <App theme="teal">
            <Suspense fallback={<GlobalLoading />}>
              {children}
            </Suspense>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                // 토스트 색도 ella-ds 시맨틱 변수를 따른다 (teal 테마)
                style: {
                  background: 'var(--eds-color-bg-surface)',
                  color: 'var(--eds-color-text-primary)',
                  border: '1px solid var(--eds-color-border-default)',
                  boxShadow: 'var(--eds-shadow-card-md)',
                },
                success: {
                  duration: 3000,
                  iconTheme: {
                    primary: 'var(--eds-color-feedback-success-text)',
                    secondary: 'var(--eds-color-bg-surface)',
                  },
                },
                error: {
                  duration: 5000,
                  iconTheme: {
                    primary: 'var(--eds-color-feedback-danger-text)',
                    secondary: 'var(--eds-color-bg-surface)',
                  },
                },
              }}
            />
          </App>
        </MswInitializer>
      </body>
    </html>
  );
}
