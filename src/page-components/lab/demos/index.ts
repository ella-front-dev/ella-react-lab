import type { ComponentType } from 'react';

import ExcelPartialDemo from './excel-partial/ExcelPartialDemo';
import SearchDraftDemo from './search-draft/SearchDraftDemo';

/** 실험 slug → 상세 화면에 바로 그리는 데모 */
export const labDemos: Record<string, ComponentType> = {
  'search-draft-applied': SearchDraftDemo,
  'excel-partial-failure': ExcelPartialDemo,
};
