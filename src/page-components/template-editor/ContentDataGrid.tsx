"use client";

import * as React from "react";

import { Badge, Button, Pagination, Select, Table, type TableColumn } from "@ella-ds/react";

import styles from "./template-editor.module.css";
import { NodeItem } from "./types";

const PAGE_SIZE_OPTIONS = [25, 50, 100].map((n) => ({ value: String(n), label: `${n}개씩` }));

export function ContentDataGrid({
  rows,
  onEdit,
  onAdd,
  addButtonLabel = '+ 항목 추가',
}: {
  rows: NodeItem[];
  onEdit: (row: NodeItem) => void;
  onAdd?: () => void;
  addButtonLabel?: string;
}) {
  const columns = React.useMemo<TableColumn<NodeItem>[]>(
    () => [
      { key: "title", header: "제목" },
      { key: "type", header: "유형", width: 140 },
      { key: "code", header: "코드", width: 160, render: (row) => row.code ?? "-" },
      { key: "formatCode", header: "포맷", width: 100, render: (row) => row.formatCode ?? "-" },
      { key: "controlId", header: "Control ID", width: 160, render: (row) => row.controlId ?? "-" },
      {
        key: "status",
        header: "상태",
        width: 100,
        render: (row) => (
          <Badge variant={row.status === "ACTIVE" ? "success" : "neutral"}>{row.status ?? "-"}</Badge>
        ),
      },
      { key: "order", header: "순서", width: 80, align: "end" },
      {
        key: "actions",
        header: "작업",
        width: 100,
        render: (row) => (
          <Button size="sm" variant="secondary" onClick={() => onEdit(row)}>
            수정
          </Button>
        ),
      },
    ],
    [onEdit]
  );

  // DataGrid의 페이지 이동을 Pagination으로 옮긴다 (page는 0부터)
  const [paginationModel, setPaginationModel] = React.useState({ page: 0, pageSize: 25 });
  const pageCount = Math.max(1, Math.ceil(rows.length / paginationModel.pageSize));
  const page = Math.min(paginationModel.page, pageCount - 1);
  const pageRows = rows.slice(page * paginationModel.pageSize, (page + 1) * paginationModel.pageSize);

  return (
    <div className={styles.stack}>
      {onAdd && (
        <div className={styles.actions}>
          <Button size="sm" onClick={onAdd}>
            {addButtonLabel}
          </Button>
        </div>
      )}
      <Table
        caption="하위 항목"
        hideCaption
        density="compact"
        columns={columns}
        rows={pageRows}
        rowKey="id"
        emptyText="하위 항목이 없습니다"
      />
      {rows.length > 0 && (
        <div className={styles.pager}>
          <Select
            label="페이지당 행 수"
            hideLabel
            size="sm"
            options={PAGE_SIZE_OPTIONS}
            value={String(paginationModel.pageSize)}
            onChange={(e) => setPaginationModel({ page: 0, pageSize: Number(e.target.value) })}
          />
          <span>총 {rows.length}개</span>
          <Pagination
            size="sm"
            page={page + 1}
            pageCount={pageCount}
            onChange={(p) => setPaginationModel((prev) => ({ ...prev, page: p - 1 }))}
          />
        </div>
      )}
    </div>
  );
}

export default ContentDataGrid;
