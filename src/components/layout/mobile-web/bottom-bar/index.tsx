'use client';

import React, { ReactNode } from 'react';

import classNames from 'classnames/bind';
import { BottomBar } from 'sample-lib-design-system';

import styles from './tablet-pc-layout.module.scss';

const cx = classNames.bind(styles);

interface MobileWebBottomBarProps {
  /** 좌측 버튼 영역 */
  leftContent?: ReactNode;
  /** 우측 버튼 영역 */
  rightContent?: ReactNode;
}

export const MobileWebBottomBar = ({ leftContent, rightContent }: MobileWebBottomBarProps) => {
  return (
    <BottomBar.Desktop
      sticky
      leftContent={
        leftContent ? (
          <div className={cx('button-wrapper')}>{leftContent}</div>
        ) : undefined
      }
      rightContent={
        rightContent ? (
          <div className={cx('button-wrapper')}>{rightContent}</div>
        ) : undefined
      }
    />
  );
};
