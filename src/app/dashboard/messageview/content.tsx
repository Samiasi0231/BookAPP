


import React, { useMemo, useState } from 'react';
import Typography from '@mui/material/Typography';
import {
  BoxProps,
  IconProps,
  ChevronIconProps,
  PageContentProps,
  TocItem,
  Metadata,
  ResponsiveReaderProps
} from '@/app/dashboard/components/types'

// --- MOCK MUI COMPONENTS ---
const Box: React.FC<BoxProps> = ({ children, className, sx, style, onClick, 'aria-disabled': ariaDisabled, 'aria-expanded': ariaExpanded, 'aria-controls': ariaControls }) => (
  <div
    className={className}
    style={{ ...style, ...sx }}
    onClick={onClick}
    aria-disabled={ariaDisabled}
    aria-expanded={ariaExpanded}
    aria-controls={ariaControls}
  >
    {children}
  </div>
);

const ArrowDropDown: React.FC<IconProps> = ({ className, fontSize = 'medium' }) => (
  <svg className={className} width={fontSize === 'small' ? "18" : "24"} height={fontSize === 'small' ? "18" : "24"} viewBox="0 0 24 24" fill="currentColor">
    <path d="M7 10l5 5 5-5z" />
  </svg>
);

const CloseIcon: React.FC<IconProps> = ({ fontSize = 'medium' }) => (
  <svg width={fontSize === 'small' ? "18" : "24"} height={fontSize === 'small' ? "18" : "24"} viewBox="0 0 24 24" fill="currentColor">
    <path d="M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z" />
  </svg>
);

const IconButton: React.FC<BoxProps> = ({ children, className, onClick }) => (
  <button className={`p-2 rounded-full transition-colors ${className}`} onClick={onClick}>
    {children}
  </button>
);

const ChevronIcon: React.FC<ChevronIconProps> = ({ className, onClick, disabled }) => (
  <Box
    className={className}
    onClick={!disabled ? onClick : undefined}
    aria-disabled={disabled}
  >
    <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
      <path d="M5.5 4.5l9 7.5-9 7.5z" />
    </svg>
  </Box>
);

// --- STATIC DATA ---
const bookMetadata = { totalPages: 40 };

const tocData: TocItem[] = [
  { id: '1.0', title: 'Section 1.0', subtitle: 'From The Messenger', pageRange: '2 - 11' },
  { id: '1.1', title: 'Section 1.1', subtitle: 'Contents', pageRange: '13' },
  { id: '2.0', title: 'Section 2.0', subtitle: 'About This Message', pageRange: '15 - 24' },
  { id: '3.0', title: 'Section 3.0', subtitle: 'The Last Message From God', pageRange: '27 - 29' },
  { id: '3.1', title: 'Section 3.1', subtitle: 'Message No. 1', pageRange: '30 - 33' },
  { id: '3.2', title: 'Section 3.2', subtitle: 'Message No. 2', pageRange: '34 - 35' },
];

const getCurrentPageMetadata = (currentPage: number): Metadata => {
  if (currentPage === 13) {
    return {
      sectionId: '1.1',
      sectionTitle: 'Section 1.1',
      bookTitle: 'The Last Message From God',
      pageType: 'TOC_PAGE',
    };
  }
  return {
    sectionId: '1.0',
    sectionTitle: 'Section 1.0',
    bookTitle: 'From The Messenger',
    pageType: 'DEFAULT_PAGE_CONTENT',
  };
};

// --- PAGE CONTENT ---
const DefaultPageContent: React.FC<PageContentProps> = ({ currentPage }) => (
  <div className="w-full flex-1 flex flex-col items-center">
    <p>Default page content {currentPage}</p>
  </div>
);

const TOCPageContent: React.FC<PageContentProps> = ({ currentPage }) => (
  <div className="w-full flex-1 flex flex-col items-center">
    <p>Table of Contents page {currentPage}</p>
  </div>
);

// --- MAIN COMPONENT ---
export const ResponsiveReader: React.FC<ResponsiveReaderProps> = ({ initialPage = 13 }) => {
  const [currentPage, setCurrentPage] = useState<number>(initialPage);
  const [isTocOpen, setIsTocOpen] = useState<boolean>(false);

  const { sectionTitle, bookTitle, pageType } = useMemo(() => getCurrentPageMetadata(currentPage), [currentPage]);
  const { totalPages } = bookMetadata;

  const PageContentComponent = pageType === 'TOC_PAGE' ? TOCPageContent : DefaultPageContent;

  return (
    <main className="flex-1 min-h-screen p-4 md:p-8 bg-[#FFFFFF] antialiased">
      <div className="max-w-[940px] mx-auto">
        <PageContentComponent currentPage={currentPage} />
      </div>
    </main>
  );
};
