"use client";

import * as React from "react";

import { useRouter } from "next/navigation";

import { Badge, Button, Card, Input, Spinner, Textarea } from "@ella-ds/react";

import { ContentDataGrid } from "./ContentDataGrid";
import { EditDrawer } from "./EditDrawer";
import { findNodeById, getChildren, getRootNodes } from "./mock";
import { getFormMockData } from "./mockFormData";
import { 
  GroupDetailView, 
  AnswerDetailView, 
  AnswerDetailItemView, 
  SubAnswerDetailView,
  FormDetailView 
} from "./NodeDetailViews";
import { SidebarTree } from "./SidebarTree";
import styles from "./template-editor.module.css";
import { NodeItem } from "./types";

interface TemplateEditorProps {
  mode: "create" | "edit";
  templateId?: string;
}

export default function TemplateEditor({ mode, templateId }: TemplateEditorProps) {
  const router = useRouter();
  const [mounted, setMounted] = React.useState(false);

  // 서식 폼 기본 정보
  const [formName, setFormName] = React.useState("");
  const [formDescription, setFormDescription] = React.useState("");

  // 노드 데이터
  const [treeNodes, setTreeNodes] = React.useState<NodeItem[]>([]); // 계층 구조
  const [detailRows, setDetailRows] = React.useState<NodeItem[]>([]); // 선택된 노드의 상세 리스트
  const [selectedNodeDetail, setSelectedNodeDetail] = React.useState<NodeItem | null>(null); // 선택된 노드 상세 정보
  const [selectedNodeId, setSelectedNodeId] = React.useState<string | null>(null);
  const [isLoadingDetail, setIsLoadingDetail] = React.useState(false);

  // Drawer state
  const [isDrawerOpen, setDrawerOpen] = React.useState(false);
  const [editingItem, setEditingItem] = React.useState<NodeItem | null>(null);
  const [drawerMode, setDrawerMode] = React.useState<"create" | "edit">("edit");

  React.useEffect(() => {
    setMounted(true);
    // edit 모드일 경우 기존 데이터 로드
    if (mode === "edit" && templateId) {
      // Mock 데이터 로드
      const mockData = getFormMockData(templateId);
      if (mockData) {
        setFormName(mockData.name);
        setFormDescription(mockData.description);
        setTreeNodes(mockData.nodes);
      }
      // TODO: 실제로는 API 호출
      // const response = await fetch(`/api/forms/${templateId}`);
      // const data = await response.json();
      // setFormName(data.name);
      // setFormDescription(data.description);
      // setTreeNodes(data.nodes);
    }
  }, [mode, templateId]);

  // 노드 선택 시 상세 정보 및 하위 리스트 로드
  const fetchNodeDetail = React.useCallback(async (nodeId: string) => {
    setIsLoadingDetail(true);
    try {

      // 임시: Mock 데이터에서 찾기
      await new Promise(resolve => setTimeout(resolve, 200));
      const selectedNode = findNodeById(treeNodes, nodeId);
      const children = getChildren(treeNodes, nodeId);
      
      setSelectedNodeDetail(selectedNode || null);
      setDetailRows(children);
      
    } catch {
      setSelectedNodeDetail(null);
      setDetailRows([]);
    } finally {
      setIsLoadingDetail(false);
    }
  }, [treeNodes]);

  // 노드 선택 변경 시 상세 정보 로드
  React.useEffect(() => {
    if (selectedNodeId) {
      fetchNodeDetail(selectedNodeId);
    } else {
      setSelectedNodeDetail(null);
      setDetailRows([]);
    }
  }, [selectedNodeId, fetchNodeDetail]);

  React.useEffect(() => {
    if (!selectedNodeId && treeNodes.length > 0) {
      const firstRoot = getRootNodes(treeNodes)[0]?.id ?? null;
      setSelectedNodeId(firstRoot);
    }
  }, [treeNodes, selectedNodeId]);

  // 선택된 노드 타입에 따른 추가 버튼 레이블
  const getAddButtonLabel = () => {
    if (!selectedNodeDetail) {
return "항목 추가";
}
    switch (selectedNodeDetail.type) {
      case "GROUP":
        return "+ 응답 추가";
      case "ANSWER":
        return "+ 응답상세 추가";
      case "ANSWER_DETAIL":
        return "+ 하위응답 추가";
      default:
        return "항목 추가";
    }
  };

  const handleEdit = (row: NodeItem) => {
    setEditingItem(row);
    setDrawerMode("edit");
    setDrawerOpen(true);
  };

  const handleAdd = () => {
    if (!selectedNodeId || !selectedNodeDetail) {
return;
}
    const parent = selectedNodeDetail;

    // 부모 타입에 따라 자식 타입 결정
    let childType: NodeItem["type"] = "ANSWER";
    if (parent.type === "GROUP") {
childType = "ANSWER";
} else if (parent.type === "ANSWER") {
childType = "ANSWER_DETAIL";
} else if (parent.type === "ANSWER_DETAIL") {
childType = "SUB_ANSWER";
}

    // 새 항목 템플릿
    const newItem: NodeItem = {
      id: `temp_${Date.now()}`,
      parentId: selectedNodeId,
      title: `새 ${childType}`,
      type: childType,
      status: "ACTIVE",
      order: detailRows.length + 1,
    };

    setEditingItem(newItem);
    setDrawerMode("create");
    setDrawerOpen(true);
  };

  const handleSave = async () => {
    
    try {
      // TODO: API에서 계층 구조 다시 가져오기
      if (mode === "edit" && templateId) {
        // const response = await fetch(`/api/forms/${templateId}`);
        // const data = await response.json();
        // setTreeNodes(data.nodes);
        
        // 임시: Mock 데이터 재로드
        const mockData = getFormMockData(templateId);
        if (mockData) {
          setTreeNodes(mockData.nodes);
        }
        
        // 현재 선택된 노드의 상세 정보 재로드
        if (selectedNodeId) {
          await fetchNodeDetail(selectedNodeId);
        }
      }
    } catch {
      // 새로고침 실패는 조용히 무시
    }
  };

  const handleAddRootGroup = () => {
    const newGroup: NodeItem = {
      id: `temp_${Date.now()}`,
      parentId: null,
      title: "새 그룹",
      type: "GROUP",
      status: "ACTIVE",
      order: getRootNodes(treeNodes).length + 1,
    };
    setEditingItem(newGroup);
    setDrawerMode("create");
    setDrawerOpen(true);
  };

  const handleSubmit = async () => {
    if (!formName.trim()) {
      alert("서식 폼 이름을 입력해주세요.");

      return;
    }

    if (treeNodes.length === 0) {
      alert("최소 1개 이상의 서식 항목을 추가해주세요.");

      return;
    }

    // TODO: API 호출
    // if (mode === 'create') {
    //   await createForm(formData);
    // } else {
    //   await updateForm(templateId, formData);
    // }

    alert(`서식 폼이 ${mode === "create" ? "생성" : "수정"}되었습니다.`);
    router.push("/samples/backoffice/template-editor");
  };

  if (!mounted) {
    return null;
  }

  const openEditSelected = () => {
    if (!selectedNodeDetail) {
return;
}
    setEditingItem(selectedNodeDetail);
    setDrawerMode('edit');
    setDrawerOpen(true);
  };

  return (
    <main className={styles.page}>
      <Card>
        <div className={styles.stack}>
          <div className={styles.headerRow}>
            <h1 className={styles.title}>
              {mode === "create" ? "새 서식 폼 등록" : "서식 폼 수정"}
            </h1>
            <Button variant="secondary" onClick={() => router.back()}>
              취소
            </Button>
          </div>

          <Input
            label="서식 폼 이름"
            placeholder="예: 고객 가입 신청서"
            value={formName}
            onChange={(e) => setFormName(e.target.value)}
            required
          />

          <Textarea
            label="서식 폼 설명"
            placeholder="이 서식의 용도를 설명해주세요"
            value={formDescription}
            onChange={(e) => setFormDescription(e.target.value)}
            rows={3}
          />
        </div>
      </Card>

      <div className={styles.workspace}>
        {/* Left: Tree */}
        <aside className={styles.sidebar}>
          <div className={styles.sidebarHead}>
            <h2 className={styles.sectionTitle}>구조 설계</h2>
            <Button size="sm" variant="secondary" onClick={handleAddRootGroup}>
              + 그룹 추가
            </Button>
          </div>
          <div className={styles.sidebarBody}>
            <SidebarTree nodes={treeNodes} selectedNodeId={selectedNodeId ?? undefined} onSelect={(id) => setSelectedNodeId(id)} />
          </div>
        </aside>

        {/* Right: Main content with table */}
        <section className={styles.main} aria-label="선택한 항목">
          {/* 선택된 노드 상세 정보 */}
          {selectedNodeDetail && (
            <div className={styles.detail}>
              <div>
                <h2 className={styles.detailTitle}>
                  {selectedNodeDetail.title}
                  <Badge variant="info">{selectedNodeDetail.type}</Badge>
                </h2>
                <div className={styles.stack}>
                  {selectedNodeDetail.description && (
                    <p className={styles.muted}>{selectedNodeDetail.description}</p>
                  )}

                  {/* 타입별 상세 정보 렌더링 */}
                  {selectedNodeDetail.type === 'GROUP' && <GroupDetailView node={selectedNodeDetail} />}
                  {selectedNodeDetail.type === 'ANSWER' && <AnswerDetailView node={selectedNodeDetail} />}
                  {selectedNodeDetail.type === 'ANSWER_DETAIL' && <AnswerDetailItemView node={selectedNodeDetail} />}
                  {selectedNodeDetail.type === 'SUB_ANSWER' && <SubAnswerDetailView node={selectedNodeDetail} />}
                  {selectedNodeDetail.type === 'FORM' && <FormDetailView node={selectedNodeDetail} />}
                </div>
              </div>
              <Button variant="secondary" size="sm" onClick={openEditSelected}>
                수정
              </Button>
            </div>
          )}

          {/* 하위 항목 리스트 */}
          <div className={styles.listHead}>
            <h3>
              하위 항목 목록
              {selectedNodeDetail && <span className={styles.muted}> ({detailRows.length}개)</span>}
            </h3>
          </div>
          {isLoadingDetail ? (
            <Spinner label="로딩 중" />
          ) : (
            <ContentDataGrid
              rows={detailRows}
              onEdit={handleEdit}
              onAdd={selectedNodeId ? handleAdd : undefined}
              addButtonLabel={getAddButtonLabel()}
            />
          )}
        </section>

        {/* 편집 패널 */}
        <EditDrawer
          open={isDrawerOpen}
          item={editingItem}
          mode={drawerMode}
          parentId={drawerMode === 'create' ? selectedNodeId : undefined}
          onClose={() => setDrawerOpen(false)}
          onSave={handleSave}
        />
      </div>

      <div className={styles.actions}>
        <Button variant="secondary" size="lg" onClick={() => router.back()}>
          취소
        </Button>
        <Button size="lg" onClick={handleSubmit}>
          {mode === "create" ? "서식 폼 생성" : "서식 폼 수정"}
        </Button>
      </div>
    </main>
  );
}
