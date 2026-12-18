import type { ApiEndpoint } from '@/lib/excelDownloader';

import { demoDataSets } from '@/components/demo/excelDemoData';

export type Scenario = 'all-success' | 'partial' | 'all-fail';

export type Row = Record<string, unknown>;

export const ENDPOINTS: ApiEndpoint[] = [
  { id: 'users', name: '사용자', url: '/api/users' },
  { id: 'products', name: '상품', url: '/api/products' },
  { id: 'orders', name: '주문', url: '/api/orders' },
];

type Fetcher = (url: string) => Promise<Response>;

/**
 * 시나리오별 가짜 fetch. 실패 응답은 실제 404처럼 HTML 본문을 준다.
 * (커밋 0e43713 당시에는 세 엔드포인트에 Mock이 없어 모두 404였다)
 */
export function createMockFetch(scenario: Scenario): Fetcher {
  return async (url) => {
    await new Promise((resolve) => setTimeout(resolve, 200));
    const endpoint = ENDPOINTS.find((e) => e.url === url);
    const fails = scenario === 'all-fail' || (scenario === 'partial' && endpoint?.id === 'orders');

    if (!endpoint || fails) {
      return new Response('<!DOCTYPE html><title>404</title>', { status: 404, headers: { 'Content-Type': 'text/html' } });
    }

    const data = demoDataSets[endpoint.id as keyof typeof demoDataSets]().slice(0, 5);

    return new Response(JSON.stringify(data), { status: 200, headers: { 'Content-Type': 'application/json' } });
  };
}

const withSource = (name: string, data: Row[] | Row): Row[] =>
  Array.isArray(data) ? data.map((item) => ({ API_소스: name, ...item })) : [{ API_소스: name, ...data }];

/**
 * 고치기 전 (0e43713 이전 downloadMultipleApis의 수집 부분).
 * 상태 코드를 보지 않고 json()을 부르고, 실패는 catch로 삼킨다. 전부 실패해도 빈 배열로 끝난다.
 */
export async function collectBefore(fetcher: Fetcher): Promise<Row[]> {
  let allData: Row[] = [];
  for (const endpoint of ENDPOINTS) {
    try {
      const response = await fetcher(endpoint.url);
      const data: Row[] | Row = await response.json();
      allData = [...allData, ...withSource(endpoint.name, data)];
    } catch {
      // 개별 엔드포인트 실패는 건너뛰고 나머지 계속 진행
    }
  }

  return allData;
}

/** 고친 뒤: 실패한 엔드포인트 이름도 함께 돌려준다 */
export interface CollectResult {
  rows: Row[];
  failed: string[];
}

const fetchJson = async (fetcher: Fetcher, url: string): Promise<Row[] | Row> => {
  const response = await fetcher(url);
  if (!response.ok) {
    throw new Error(`${url} 응답 실패 (${response.status})`);
  }

  return response.json();
};

/**
 * 고친 뒤 (0e43713의 정책). 상태 코드로 먼저 끊고, 모두 실패하면 파일을 만들지 않고 에러를 던진다.
 * 일부만 실패하면 나머지 데이터로 진행한다. failed 목록은 이 데모에서 경고를 보여 주려고 덧붙였다.
 */
export async function collectAfter(fetcher: Fetcher): Promise<CollectResult> {
  let rows: Row[] = [];
  const failed: string[] = [];
  for (const endpoint of ENDPOINTS) {
    try {
      rows = [...rows, ...withSource(endpoint.name, await fetchJson(fetcher, endpoint.url))];
    } catch {
      failed.push(endpoint.name);
    }
  }

  if (failed.length === ENDPOINTS.length) {
    throw new Error('모든 API 호출에 실패했습니다.');
  }

  return { rows, failed };
}
