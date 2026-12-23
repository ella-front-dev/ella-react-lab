"use client";

import * as React from "react";

import { getChildren, getRootNodes } from "./mock";
import styles from "./template-editor.module.css";
import { NodeItem } from "./types";

function Chevron({ open }: { open: boolean }) {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path
        d={open ? "M4 6l4 4 4-4" : "M6 4l4 4-4 4"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function SidebarTree({
  nodes,
  selectedNodeId,
  onSelect,
}: {
  nodes: NodeItem[];
  selectedNodeId?: string | null;
  onSelect: (id: string) => void;
}) {
  const [mounted, setMounted] = React.useState(false);
  const [expanded, setExpanded] = React.useState<Set<string>>(new Set());
  const roots = React.useMemo(() => getRootNodes(nodes), [nodes]);

  React.useEffect(() => {
    setMounted(true);
    // 루트 노드 자동 펼침
    if (roots.length > 0) {
      setExpanded(new Set(roots.map(r => r.id)));
    }
  }, [roots]);

  if (!mounted) {

    return null;
  }

  if (nodes.length === 0) {

    return (
      <div className={styles.treeEmpty}>
        <p className={styles.muted}>등록된 항목이 없습니다</p>
        <p className={styles.muted}>
          상단의 &quot;그룹 추가&quot; 버튼으로 첫 항목을 만들어보세요
        </p>
      </div>
    );
  }

  const toggleExpand = (nodeId: string) => {
    setExpanded(prev => {
      const next = new Set(prev);
      if (next.has(nodeId)) {
        next.delete(nodeId);
      } else {
        next.add(nodeId);
      }

      return next;
    });
  };

  const renderNode = (node: NodeItem, level: number = 0) => {
    const children = getChildren(nodes, node.id);
    const hasChildren = children.length > 0;
    const isExpanded = expanded.has(node.id);
    const isSelected = selectedNodeId === node.id;

    return (
      <li key={node.id}>
        <div className={styles.treeRow} style={{ paddingLeft: `${level}rem` }}>
          {hasChildren ? (
            <button
              type="button"
              className={styles.treeToggle}
              aria-expanded={isExpanded}
              aria-label={`${node.title} ${isExpanded ? "접기" : "펼치기"}`}
              onClick={() => toggleExpand(node.id)}
            >
              <Chevron open={isExpanded} />
            </button>
          ) : (
            <span className={styles.treeSpacer} aria-hidden="true" />
          )}
          <button
            type="button"
            className={styles.treeItem}
            aria-current={isSelected ? "true" : undefined}
            onClick={() => onSelect(node.id)}
          >
            <span>{node.title}</span>
            <span className={styles.treeType}>{node.type}</span>
          </button>
        </div>
        {hasChildren && isExpanded && (
          <ul>{children.map((child) => renderNode(child, level + 1))}</ul>
        )}
      </li>
    );
  };


  return (
    <nav aria-label="서식 구조">
      <ul className={styles.tree}>{roots.map((r) => renderNode(r, 0))}</ul>
    </nav>
  );
}

export default SidebarTree;
