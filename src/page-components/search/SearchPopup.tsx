'use client';

import React, { useState, useEffect } from 'react';

import { Button, Checkbox, Dialog, Input, Spinner } from '@ella-ds/react';
import { v4 as uuidv4 } from 'uuid';

import styles from './SearchPopup.module.css';

const DEVICE_OPTIONS = ['PC', '태블릿', '스마트폰'];
const CATEGORY_OPTIONS = ['FP', '주간보험자', '계약자', '진단자1', '진단자2'];

interface SearchPopupProps {
  open: boolean;
  onClose: () => void;
  onSelect: (items: ListItem[]) => void;
}

interface ListItem {
  id: string;
  title: string;
  code: string;
  category: string;
  disabled?: boolean;
}

// 전체 항목 데이터 (검색으로 추가할 수 있는 모든 데이터)
const allItemsData: ListItem[] = [
  // 기존 선택된 항목들 (처음 3개)
  {
    id: uuidv4(),
    title: '대면설명 확인 > 상품설명서 전달',
    category: '그룹명',
    code: 'ADVTC_DOC_CRP_OTHM_002'
  },
  {
    id: uuidv4(),
    title: '대면설명 확인 > 상품설명서 작성 내용에 대한 동의 여부',
    category: '그룹명',
    code: 'ADVTC_DOC_CRP_OTHM_003'
  },
  {
    id: uuidv4(),
    title: '대면설명 확인 > 대면설명 세부 정보',
    category: '그룹명',
    code: 'ADVTC_DOC_CRP_OTHM_004'
  },
  // 추가 가능한 항목들
  {
    id: uuidv4(),
    title: '청약서 > 보험료 자동이체 납입 신청',
    category: '그룹명',
    code: 'ADVTC_DOC_CRP_OTHM_005'
  },
  {
    id: uuidv4(),
    title: '청약서 > 보험가입 질문',
    category: '그룹명',
    code: 'ADVTC_DOC_CRP_OTHM_006'
  },
  {
    id: uuidv4(),
    title: '보험계약 비교안내 확인 > 계약자가 보유중인 보/치/상 계약 확인',
    category: '그룹명',
    code: 'ADVTC_DOC_CRP_OTHM_007'
  },
  {
    id: uuidv4(),
    title: '계약전정보제공확인(공고의무상품 3년경과 가입) > 계약제한 이용을 위한 계약제한 고지의무',
    category: '그룹명',
    code: 'ADVTC_DOC_CRP_OTHM_008'
  },
  {
    id: uuidv4(),
    title: '개인정보 수집 이용 동의서',
    category: '그룹명',
    code: 'ADVTC_DOC_CRP_OTHM_009'
  },
  {
    id: uuidv4(),
    title: '마케팅 정보 수신 동의',
    category: '그룹명',
    code: 'ADVTC_DOC_CRP_OTHM_010'
  },
  {
    id: uuidv4(),
    title: '보험료 납입 안내',
    category: '그룹명',
    code: 'ADVTC_DOC_CRP_OTHM_011'
  },
  {
    id: uuidv4(),
    title: '계약 체결 전 알릴 의무',
    category: '그룹명',
    code: 'ADVTC_DOC_CRP_OTHM_012'
  },
  {
    id: uuidv4(),
    title: '보험금 청구 절차 안내',
    category: '그룹명',
    code: 'ADVTC_DOC_CRP_OTHM_013'
  },
  {
    id: uuidv4(),
    title: '약관 및 청약서 교부 확인',
    category: '그룹명',
    code: 'ADVTC_DOC_CRP_OTHM_014'
  },
  {
    id: uuidv4(),
    title: '보험료 계산서 및 영수증',
    category: '그룹명',
    code: 'ADVTC_DOC_CRP_OTHM_015'
  },
  {
    id: uuidv4(),
    title: '특약 가입 동의서',
    category: '그룹명',
    code: 'ADVTC_DOC_CRP_OTHM_016'
  }
];

export default function SearchPopup({ open, onClose, onSelect }: SearchPopupProps) {
  // 폼 상태
  const [deviceType, setDeviceType] = useState('PC');
  const [categoryType, setCategoryType] = useState('FP');
  
  // 리스트 상태
  const [leftItems, setLeftItems] = useState<ListItem[]>([]); // 선택된 항목들
  const [rightItems, setRightItems] = useState<ListItem[]>([]); // 전체 항목들
  const [filteredRightItems, setFilteredRightItems] = useState<ListItem[]>([]); // 필터된 오른쪽 항목들
  
  // 검색 및 선택 상태
  const [searchKeyword, setSearchKeyword] = useState('');
  const [selectedRightItems, setSelectedRightItems] = useState<string[]>([]);
  const [selectedLeftItems, setSelectedLeftItems] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [draggedItem, setDraggedItem] = useState<string | null>(null);
  const [dragOverIndex, setDragOverIndex] = useState<number | null>(null);
  
  // 에러 상태
  const [errors, setErrors] = useState({
    deviceType: false,
    categoryType: false,
    date: false // 날짜 필드 추가시 사용
  });

  // 유효성 검증 함수
  const validateForm = () => {
    const newErrors = {
      deviceType: !deviceType,
      categoryType: !categoryType,
      date: false // 날짜 필드가 추가되면 여기에 날짜 검증 로직 추가
    };
    
    setErrors(newErrors);

    return !Object.values(newErrors).some(error => error);
  };

  // API에서 선택된 데이터 가져오기 (조회 버튼)
  const fetchSelectedItems = async () => {
    setLoading(true);
    try {
      // 실제로는 선택된 항목들을 API에서 가져옴
      // const selectedData = await api.get('/selected-items', { 
      //   params: { deviceType, categoryType } 
      // });
      
      // 임시로 기존에 선택된 항목들 시뮬레이션 (처음 3개 항목이 이미 선택되어 있다고 가정)
      await new Promise(resolve => setTimeout(resolve, 500)); // 로딩 시뮬레이션
      
      const selectedItems = allItemsData.slice(0, 3); // 처음 3개 항목을 선택된 것으로 가정
      setLeftItems(selectedItems);
      
      // 오른쪽 리스트는 전체 데이터에서 선택된 것들은 disabled 처리
      const allItems = allItemsData.map(item => ({
        ...item,
        disabled: selectedItems.some(selected => selected.id === item.id)
      }));
      
      setRightItems(allItems);
      setFilteredRightItems(allItems);
      
    } catch {
      // 로드 실패는 조용히 무시
    } finally {
      setLoading(false);
    }
  };

  // 검색어 변경 시 실시간 필터링
  useEffect(() => {
    if (searchKeyword) {
      const filtered = rightItems.filter(item =>
        item.title.toLowerCase().includes(searchKeyword.toLowerCase()) ||
        item.code.toLowerCase().includes(searchKeyword.toLowerCase())
      );
      setFilteredRightItems(filtered);
    } else {
      setFilteredRightItems(rightItems);
    }
  }, [searchKeyword, rightItems]);

  // 왼쪽(추가 가능한) → 오른쪽(현재 구성) 이동
  const moveToLeft = () => {
    const itemsToMove = rightItems.filter(item => selectedRightItems.includes(item.id));
    
    // 오른쪽(현재 구성)에 추가
    setLeftItems(prev => [...prev, ...itemsToMove]);
    
    // 왼쪽(추가 가능한)에서 disabled 처리
    setRightItems(prev => prev.map(item => 
      selectedRightItems.includes(item.id) ? { ...item, disabled: true } : item
    ));
    
    setFilteredRightItems(prev => prev.map(item => 
      selectedRightItems.includes(item.id) ? { ...item, disabled: true } : item
    ));
    
    setSelectedRightItems([]);
  };

  // 오른쪽(현재 구성) → 왼쪽(추가 가능한) 이동 (복원)
  const moveToRight = () => {
    const idsToRemove = selectedLeftItems;
    
    // 오른쪽(현재 구성)에서 제거
    setLeftItems(prev => prev.filter(item => !idsToRemove.includes(item.id)));
    
    // 왼쪽(추가 가능한)에서 disabled 해제
    setRightItems(prev => prev.map(item => 
      idsToRemove.includes(item.id) ? { ...item, disabled: false } : item
    ));
    
    setFilteredRightItems(prev => prev.map(item => 
      idsToRemove.includes(item.id) ? { ...item, disabled: false } : item
    ));
    
    setSelectedLeftItems([]);
  };

  // 드래그 앤 드롭 핸들러
  const handleDragStart = (e: React.DragEvent, itemId: string) => {
    setDraggedItem(itemId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e: React.DragEvent, index: number) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    setDragOverIndex(index);
  };

  const handleDragLeave = () => {
    setDragOverIndex(null);
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    
    if (!draggedItem) {
return;
}

    const dragIndex = leftItems.findIndex(item => item.id === draggedItem);
    if (dragIndex === -1) {
return;
}

    // 배열 재정렬
    const newItems = [...leftItems];
    const [draggedItemData] = newItems.splice(dragIndex, 1);
    newItems.splice(dropIndex, 0, draggedItemData);

    setLeftItems(newItems);
    setDraggedItem(null);
    setDragOverIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedItem(null);
    setDragOverIndex(null);
  };

  // 체크박스 핸들러
  const handleRightItemCheck = (itemId: string) => {
    setSelectedRightItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleLeftItemCheck = (itemId: string) => {
    setSelectedLeftItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const handleConfirm = () => {
    if (!validateForm()) {
      return;
    }
    
    if (leftItems.length === 0) {
      alert('구성 항목을 최소 1개 이상 선택해주세요.');

      return;
    }
    
    onSelect(leftItems);
  };

  const handleCancel = () => {
    onClose();
  };

  return (
    <Dialog
      open={open}
      onClose={onClose}
      size="lg"
      className={styles.dialog}
      title="구성항목 수정"
      footer={
        <>
          <Button onClick={handleCancel} variant="secondary">
            취소
          </Button>
          <Button onClick={handleConfirm}>
            저장
          </Button>
        </>
      }
    >
      <div className={styles.body}>
        {/* 검색 조건 */}
        {/* 디바이스 선택 (ella-ds에 라디오가 없어 네이티브 라디오를 fieldset으로 묶는다) */}
        <fieldset className={styles.fieldset} aria-invalid={errors.deviceType || undefined}>
          <legend className={styles.legend}>
            디바이스 <span className={styles.required} aria-hidden="true">*</span>
          </legend>
          <div className={styles.radios}>
            {DEVICE_OPTIONS.map((value) => (
              <label key={value} className={styles.radio}>
                <input
                  type="radio"
                  name="search-popup-device"
                  value={value}
                  checked={deviceType === value}
                  onChange={(e) => setDeviceType(e.target.value)}
                  required
                />
                {value}
              </label>
            ))}
          </div>
          {errors.deviceType && (
            <p className={styles.errorText}>디바이스를 선택해주세요.</p>
          )}
        </fieldset>

        {/* 항목 검색 */}
        <fieldset className={styles.fieldset} aria-invalid={errors.categoryType || undefined}>
          <legend className={styles.legend}>
            항목 검색 <span className={styles.required} aria-hidden="true">*</span>
          </legend>
          <div className={styles.radios}>
            {CATEGORY_OPTIONS.map((value) => (
              <label key={value} className={styles.radio}>
                <input
                  type="radio"
                  name="search-popup-category"
                  value={value}
                  checked={categoryType === value}
                  onChange={(e) => setCategoryType(e.target.value)}
                  required
                />
                {value}
              </label>
            ))}
            <Button
              onClick={fetchSelectedItems}
              disabled={!deviceType || !categoryType}
              loading={loading}
            >
              조회
            </Button>
          </div>
          {errors.categoryType && (
            <p className={styles.errorText}>항목 검색 유형을 선택해주세요.</p>
          )}
        </fieldset>

        {/* 리스트 영역 */}
        <div className={styles.lists}>
          {/* 왼쪽: 추가 가능한 항목들 */}
          <section className={styles.listPanel} aria-labelledby="search-popup-available">
            <div className={styles.listHead}>
              <h3 id="search-popup-available" className={styles.listTitle}>추가 가능한 항목들</h3>
              <div className={styles.search}>
                <Input
                  label="항목 검색어"
                  hideLabel
                  type="search"
                  size="sm"
                  placeholder="검색..."
                  value={searchKeyword}
                  onChange={(e) => setSearchKeyword(e.target.value)}
                />
              </div>
            </div>
            <div className={styles.listBody}>
              {loading ? (
                <div className={styles.center}><Spinner label="로딩 중" /></div>
              ) : (
                <ul className={styles.items}>
                  {filteredRightItems.map((item) => {
                    const selected = selectedRightItems.includes(item.id);

                    return (
                      <li key={item.id}>
                        <button
                          type="button"
                          className={styles.pickItem}
                          aria-pressed={selected}
                          disabled={item.disabled}
                          onClick={() => !item.disabled && handleRightItemCheck(item.id)}
                        >
                          <span className={styles.itemTitle}>{item.title}</span>
                          <span className={styles.itemMeta}>{`${item.category} : ${item.code}`}</span>
                        </button>
                      </li>
                    );
                  })}
                  {filteredRightItems.length === 0 && !loading && (
                    <li className={styles.emptyItem}>
                      {rightItems.length === 0 ? '조회 후 추가할 항목들을 검색해보세요.' : '검색 결과가 없습니다.'}
                    </li>
                  )}
                </ul>
              )}
            </div>
          </section>

          {/* 중간: 이동 버튼들 */}
          <div className={styles.moves}>
            <Button onClick={moveToLeft} disabled={selectedRightItems.length === 0} suffix="→">
              추가
            </Button>
            <Button variant="secondary" onClick={moveToRight} disabled={selectedLeftItems.length === 0} prefix="←">
              제거
            </Button>
          </div>

          {/* 오른쪽: 현재 조회된 항목들 */}
          <section className={styles.listPanel} aria-labelledby="search-popup-current">
            <div className={styles.listHead}>
              <h3 id="search-popup-current" className={styles.listTitle}>현재 구성 항목들</h3>
            </div>
            <div className={styles.listBody}>
              <ul className={styles.items}>
                {leftItems.map((item, index) => (
                  <li
                    key={item.id}
                    className={styles.dragItem}
                    data-drag-over={dragOverIndex === index || undefined}
                    draggable
                    onDragStart={(e) => handleDragStart(e, item.id)}
                    onDragOver={(e) => handleDragOver(e, index)}
                    onDragLeave={handleDragLeave}
                    onDrop={(e) => handleDrop(e, index)}
                    onDragEnd={handleDragEnd}
                  >
                    <span className={styles.order} aria-hidden="true">{index + 1}</span>
                    <span className={styles.grip} aria-hidden="true">⋮⋮</span>
                    <Checkbox
                      label={item.title}
                      helperText={`${item.category} : ${item.code}`}
                      checked={selectedLeftItems.includes(item.id)}
                      onChange={() => handleLeftItemCheck(item.id)}
                    />
                  </li>
                ))}
                {leftItems.length === 0 && (
                  <li className={styles.emptyItem}>
                    조회 버튼을 클릭하여 현재 구성 항목들을 불러오세요.
                  </li>
                )}
              </ul>
            </div>
          </section>
        </div>
      </div>
    </Dialog>
  );
}
