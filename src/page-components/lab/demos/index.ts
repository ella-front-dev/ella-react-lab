import type { ComponentType } from 'react';

import ExcelPartialDemo from './excel-partial/ExcelPartialDemo';
import LargeFormDemo from './large-form/LargeFormDemo';
import NestedRenderDemo from './nested-render/NestedRenderDemo';
import SearchDraftDemo from './search-draft/SearchDraftDemo';
import TreeEditorDemo from './tree-editor/TreeEditorDemo';

/** 실험 단계의 demo 키 → 그 단계 아래에 바로 그리는 데모 */
export const labDemos: Record<string, ComponentType> = {
  'search-draft': SearchDraftDemo,
  'excel-partial': ExcelPartialDemo,
  'nested-render': NestedRenderDemo,
  'large-form': LargeFormDemo,
  'tree-editor': TreeEditorDemo,
};
