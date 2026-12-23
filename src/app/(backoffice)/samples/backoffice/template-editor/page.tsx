"use client";

import * as React from "react";

import { useRouter } from "next/navigation";

import { Badge, Button, Table, type TableColumn } from "@ella-ds/react";

import styles from "../samples.module.css";

type FormTemplate = {
  id: string;
  name: string;
  description: string;
  nodeCount: number;
  status: "ACTIVE" | "INACTIVE";
  createdAt: string;
  updatedAt: string;
};
// ⚠️ 데모용 임시(Mock) 데이터입니다. 실제 서식이 아닌 예시 항목입니다.
const mockForms: FormTemplate[] = [
  {
    id: "1",
    name: "[예시] 샘플 서식 템플릿 1",
    description: "Template Editor 데모용 기본 정보 수집 예시 서식입니다",
    nodeCount: 15,
    status: "ACTIVE",
    createdAt: "2025-01-10",
    updatedAt: "2025-01-15",
  },
  {
    id: "2",
    name: "[예시] 샘플 서식 템플릿 2",
    description: "다단계 입력 항목을 포함한 예시 서식입니다",
    nodeCount: 28,
    status: "ACTIVE",
    createdAt: "2025-01-08",
    updatedAt: "2025-01-12",
  },
  {
    id: "3",
    name: "[예시] 샘플 서식 템플릿 3",
    description: "설문형 입력 항목을 포함한 예시 서식입니다",
    nodeCount: 12,
    status: "INACTIVE",
    createdAt: "2024-12-20",
    updatedAt: "2024-12-25",
  },
];

export default function TemplateListPage() {
  const router = useRouter();
  const [forms, setForms] = React.useState<FormTemplate[]>(mockForms);

  const handleDelete = (id: string) => {
    if (confirm("정말 이 서식 템플릿을 삭제하시겠습니까?")) {
      setForms((prev) => prev.filter((t) => t.id !== id));
      // TODO: API 호출
      // await deleteForm(id);
    }
  };

  const columns: TableColumn<FormTemplate>[] = [
    { key: "name", header: "템플릿 이름", width: "30%", render: (form) => <strong>{form.name}</strong> },
    { key: "description", header: "설명", width: "30%", render: (form) => <span className={styles.truncate}>{form.description}</span> },
    { key: "nodeCount", header: "항목 수", align: "center", width: "10%", render: (form) => `${form.nodeCount}개` },
    {
      key: "status",
      header: "상태",
      align: "center",
      width: "10%",
      render: (form) => (
        <Badge variant={form.status === "ACTIVE" ? "success" : "neutral"}>
          {form.status === "ACTIVE" ? "활성" : "비활성"}
        </Badge>
      ),
    },
    { key: "updatedAt", header: "수정일", align: "center", width: "10%" },
    {
      key: "actions",
      header: "작업",
      align: "center",
      width: "10%",
      render: (form) => (
        <div className={styles.row}>
          <Button size="sm" variant="secondary" href={`/samples/backoffice/template-editor/${form.id}`} aria-label={`${form.name} 수정`}>
            수정
          </Button>
          <Button size="sm" variant="danger" onClick={() => handleDelete(form.id)} aria-label={`${form.name} 삭제`}>
            삭제
          </Button>
        </div>
      ),
    },
  ];

  return (
    <main className={styles.page}>
      <div className={styles.headerRow}>
        <h1 className={styles.title}>서식 템플릿 관리</h1>
        <Button size="lg" onClick={() => router.push("/samples/backoffice/template-editor/new")}>
          + 새 템플릿 만들기
        </Button>
      </div>

      {forms.length === 0 ? (
        <div className={styles.empty}>
          <p className={styles.muted}>등록된 템플릿이 없습니다</p>
          <Button onClick={() => router.push("/samples/backoffice/template-editor/new")}>
            첫 템플릿 만들기
          </Button>
        </div>
      ) : (
        <Table caption="서식 템플릿 목록" hideCaption columns={columns} rows={forms} rowKey="id" />
      )}
    </main>
  );
}
