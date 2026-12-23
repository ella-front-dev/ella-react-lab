'use client';

import { useCallback, useMemo, useState } from 'react';

import { Badge } from '@ella-ds/react';

import { ContentDataGrid } from '@/page-components/template-editor/ContentDataGrid';
import { findNodeById, getChildren } from '@/page-components/template-editor/mock';
import { SidebarTree } from '@/page-components/template-editor/SidebarTree';
import type { NodeItem } from '@/page-components/template-editor/types';

import styles from '../demos.module.css';
import EdsScope from '../EdsScope';

import local from './TreeEditorDemo.module.css';

/**
 * (3) 트리 구조로 다시 설계 — 왼쪽 트리에서 노드를 고르면 오른쪽 표에 그 노드의 바로 아래 항목만 그린다.
 * 원래 화면(/samples/backoffice/template-editor)의 SidebarTree·ContentDataGrid를 그대로 쓰고,
 * 데이터만 작은 목업으로 바꿨다. 표의 "수정"은 데모에서 그 항목으로 한 단계 내려가기로 쓴다.
 */

const node = (id: string, parentId: string | null, title: string, type: NodeItem['type'], order: number, extra: Partial<NodeItem> = {}): NodeItem => ({
  id,
  parentId,
  title,
  type,
  order,
  status: 'ACTIVE',
  ...extra,
});

const MOCK_NODES: NodeItem[] = [
  node('f1', null, '고객 설문 서식', 'FORM', 1, { code: 'FORM_001' }),
  node('g1', 'f1', '기본 정보', 'GROUP', 1, { code: 'GROUP_001' }),
  node('g2', 'f1', '만족도', 'GROUP', 2, { code: 'GROUP_002' }),
  node('a1', 'g1', '연령대', 'ANSWER', 1, { code: 'ANSR_001', formatCode: 'RADI' }),
  node('a2', 'g1', '가입 경로', 'ANSWER', 2, { code: 'ANSR_002', formatCode: 'CHBX' }),
  node('a3', 'g2', '전반적 만족도', 'ANSWER', 1, { code: 'ANSR_003', formatCode: 'RADI' }),
  node('a4', 'g2', '개선 의견', 'ANSWER', 2, { code: 'ANSR_004', formatCode: 'TEXT', status: 'INACTIVE' }),
  node('d1', 'a1', '20대', 'ANSWER_DETAIL', 1, { controlId: 'age_rdg', controlValue: '1' }),
  node('d2', 'a1', '30대', 'ANSWER_DETAIL', 2, { controlId: 'age_rdg', controlValue: '2' }),
  node('d3', 'a1', '40대 이상', 'ANSWER_DETAIL', 3, { controlId: 'age_rdg', controlValue: '3' }),
  node('d4', 'a3', '만족', 'ANSWER_DETAIL', 1, { controlId: 'sat_rdg', controlValue: '1' }),
  node('d5', 'a3', '보통', 'ANSWER_DETAIL', 2, { controlId: 'sat_rdg', controlValue: '2' }),
  node('s1', 'd5', '이유 입력', 'SUB_ANSWER', 1, { formatCode: 'TEXT', controlId: 'sat_reason' }),
];

export default function TreeEditorDemo() {
  const [selectedId, setSelectedId] = useState<string>('f1');
  const selected = findNodeById(MOCK_NODES, selectedId);
  const rows = useMemo(() => getChildren(MOCK_NODES, selectedId), [selectedId]);
  // 트리의 노드를 바꿔 고르는 것과 같게, 표에서 한 단계 아래로 내려간다
  const handleEdit = useCallback((row: NodeItem) => setSelectedId(row.id), []);

  return (
    <EdsScope>
      <div className={styles.panel}>
        <p className={styles.muted}>
          왼쪽 트리에서 노드를 고르세요. 오른쪽 표에는 고른 노드의 바로 아래 항목만 그립니다
          (전체 {MOCK_NODES.length}개 중 지금 그린 행 {rows.length}개). 데모에서는 표의 “수정”을 누르면 그 항목으로 한 단계 내려갑니다.
        </p>
        <div className={local.layout}>
          <div className={local.tree}>
            <SidebarTree nodes={MOCK_NODES} selectedNodeId={selectedId} onSelect={setSelectedId} />
          </div>
          <div className={local.main}>
            {selected && (
              <p className={local.selected}>
                <strong>{selected.title}</strong>
                <Badge variant="info">{selected.type}</Badge>
              </p>
            )}
            <ContentDataGrid rows={rows} onEdit={handleEdit} />
          </div>
        </div>
      </div>
    </EdsScope>
  );
}
