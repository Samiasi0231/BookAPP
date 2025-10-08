import React, { useMemo, useState, CSSProperties } from 'react';
import Typography from '@mui/material/Typography';

export interface NavItemProps {
  icon: React.ElementType;
  label: string;
  isActive?: boolean;
  onClick?: () => void;
}

export interface SidebarProps {
  activeItem: string;
  setActiveItem: (id: string) => void;
  isMobile: boolean;
  onClose: () => void;
}

interface ChevronIconProps {
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
}


export interface BoxProps {
  children?: React.ReactNode;
  className?: string;
  sx?: CSSProperties;
  style?: CSSProperties;
  onClick?: () => void;
  'aria-disabled'?: boolean;
  'aria-expanded'?: boolean;
  'aria-controls'?: string;
}

export interface IconProps {
  className?: string;
  fontSize?: 'small' | 'medium';
}


export interface PageContentProps {
  currentPage: number;
}

export interface TocItem {
  id: string;
  title: string;
  subtitle: string;
  pageRange: string;
}

export interface Metadata {
  sectionId: string;
  sectionTitle: string;
  bookTitle: string;
  pageType: 'TOC_PAGE' | 'DEFAULT_PAGE_CONTENT';
}

export interface ResponsiveReaderProps {
  initialPage?: number;
}
