

import React, { useMemo, useState } from 'react';
import Box from '@mui/material/Box'; 
import { ChevronIconProps } from "@/app/dashboard/components/types"
import Typography from '@mui/material/Typography';
import { ArrowDropDown } from '@mui/icons-material'; 
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';

// Define static book structure data and TOC structure
const bookMetadata = {
  sectionTitle: "Section 1.0",
  bookTitle: "From The Messenger",
  totalPages: 40,
};

// Placeholder Table of Contents data
const tocData = [
  { id: '1.0', title: 'Section 1.0', subtitle: 'From The Messenger' },
  { id: '1.1', title: 'Section 1.1', subtitle: 'Content' },
  { id: '2.0', title: 'Section 2.0', subtitle: 'About This Message' },
  { id: '3.0', title: 'Section 3.0', subtitle: 'The Last Message From God' },
  { id: '3.1', title: 'Section 3.1', subtitle: 'Message No. 1' },
  { id: '3.2', title: 'Section 3.2', subtitle: 'Message No. 2' },
];

export default function ResponsiveReader({ initialPage = 2 }) {
  // Use state to manage the current page, allowing navigation.
  const [currentPage, setCurrentPage] = useState(initialPage);
  
  // New state to manage the visibility/interaction of the dropdown menus
  const [isTocOpen, setIsTocOpen] = useState(false);

  // Destructure static book metadata
  const { sectionTitle, bookTitle, totalPages } = bookMetadata;

  // Derive the current section ID (e.g., '1.0' from 'Section 1.0')
  const currentSectionId = sectionTitle.split(' ')[1];

  // --- Navigation Handlers ---
  const handlePrev = () => {
    setCurrentPage(prev => Math.max(1, prev - 1));
  };

  const handleNext = () => {
    setCurrentPage(prev => Math.min(totalPages, prev + 1));
  };

  // --- Menu Handler (TOC/Detailed Progress) ---
  const handleTocToggle = () => {
    // Only toggle the menu if the user interacts with the TOC areas
    setIsTocOpen(prev => !prev);
  };
  
  // Closes the TOC overlay (can be used on click outside or on navigation)
  const handleCloseToc = () => {
    setIsTocOpen(false);
  };
  // ---------------------------------------------

  // --- Dynamic Progress Logic ---
  const progressPercentage = useMemo(() => {
    if (totalPages === 0) return 0;
    const percentage = (currentPage / totalPages) * 100;
    return Math.min(100, Math.max(0, percentage)); 
  }, [currentPage, totalPages]);

  const progressBarWidth = `${progressPercentage}%`;
  
  // Style class helpers for navigation controls
  const prevDisabled = currentPage === 1;
  const nextDisabled = currentPage === totalPages;
  
 
  const baseNavClasses = "text-gray-500 hover:text-gray-900 transition-colors w-6 h-6";

  const prevClasses = prevDisabled 
    ? "text-gray-300 cursor-not-allowed" 
    : `${baseNavClasses} cursor-pointer`;

  const nextClasses = nextDisabled
    ? "text-gray-300 cursor-not-allowed" 
    : `${baseNavClasses} cursor-pointer`;
  
  
  const arrowRotationClass = isTocOpen ? 'rotate-180' : 'rotate-0';
  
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



  return (
    // Added min-h-screen to ensure the white background fills the entire viewport
    <main className="flex-1 min-h-screen p-4 md:p-8 bg-[#FFFFFF] ">
      <div className="max-w-[940px] mx-auto">
        {/* Document frame: relative position is key for absolute TOC positioning */}
        {/* Removed fixed min-h-[] to eliminate unwanted scroll artifact */}
        <div className=" relative px-6 py-8 md:px-10 md:py-16 flex flex-col items-center h-full">
          
          {/* Mobile-only close button top-right - Retained */}
          <div className="md:hidden absolute top-3 right-3">
            <IconButton size="small" className="bg-white shadow">
              <CloseIcon fontSize="small" />
            </IconButton>
          </div>

          {/* Table of Contents Overlay (TOC) */}
          <Box 
            className={`absolute z-20 w-64 max-w-xs bg-white rounded-xl shadow-2xl p-4 md:p-6 transition-all duration-300 ease-in-out border border-gray-100 ${
              isTocOpen ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'
            }`}
            style={{ 
              bottom: '80px', // Positioned above the bottom bar
              left: '16px', // Aligned to the left edge of the content area
              transform: isTocOpen ? 'translateY(0)' : 'translateY(100%)', 
              maxHeight: '70vh',
              overflowY: 'auto'
            }}
          >
            {tocData.map((item) => {
              const isActive = item.id === currentSectionId;
              return (
                <Box 
                  key={item.id} 
                  onClick={handleCloseToc} // Close on selection (placeholder for actual navigation)
                  className={`py-3 px-3 cursor-pointer rounded-lg transition-colors 
                    ${isActive ? 'bg-[#EEEDF9] border-l-4 border-indigo-600' : 'hover:bg-gray-50'}
                  `}
                >
                  <Typography 
                    className={`text-lg font-semibold ${isActive ? 'text-gray-900' : 'text-gray-600'}`}
                  >
                    {item.title}
                  </Typography>
                  <Typography 
                    className={`text-sm ${isActive ? 'text-gray-700' : 'text-gray-400'}`}
                  >
                    {item.subtitle}
                  </Typography>
                </Box>
              );
            })}
            {/* Added padding at the bottom for scroll view */}
            <div className="h-2" /> 
          </Box>


          {/* Reading Content Area */}
          <div className="w-full flex-1 flex flex-col items-center">
            
            {/* Top Header Section (Dynamic Page Number) */}
            <div className="w-full text-center mb-8 font-serif">
                {/* Dynamically display the current page number */}
                <p className="text-sm text-gray-500 mb-2 tabular-nums">{currentPage}</p>
                <p className="text-xs text-gray-400 mb-4">The Last Message From God</p>
                <h2 className="text-xl font-bold mb-1">1.0</h2>
                <h3 className="text-lg italic text-gray-700 mb-8">From The Messenger</h3>
                <h4 className="text-base font-bold text-gray-800 mb-6">Children of God,</h4>
            </div>

            {/* Main Body Text Container */}
            <div className="w-full max-w-xl text-justify text-base leading-relaxed text-gray-800 font-serif">
                <p className="mb-6 indent-8">
                    Congratulations for being a partaker of this unique visitation of God Almighty; the I am that I am and Father of all upon mankind in our days. What you have in your hand now is one last and unique thing which the Lord has done for mankind.
                </p>
                <p className="mb-6 indent-8">
                    This is the Last Message From God both to the Church and to all mankind which it pleased Him that I should receive, write and publish for this and all future generations till the last day of this Earth. And for a sign to you that He (God) sent me, He also gave me to publish, two books containing many things that were never known to mankind before June 1998. They are **Summary And Interpretation Of The Book Of Revelation and Summary And Interpretation Of The Whole Bible**. The Books are also called **The Last Message from God**.
                </p>
                <p className="mb-6 indent-8">
                    The wisdom of God in its entirety cannot be completely unraveled by anyone. However, the last message is God’s perfection of our knowledge and understanding of His wisdom in relation to all of obedience to His creation, and the root of all disobedience to God as was never known to mankind before June 1998. The message is in two books namely: Summary And Interpretation Of The Book Of Revelation and Summary And Interpretation Of The Holy Bible. We are indeed the chosen generation, a royal priesthood and a peculiar people of God.
                </p>
                <p className="indent-8">
                    The last message is the fulfillment of the Bible as the book of Prophecy, the review of the Bible as the History of mankind, the interpretation of the Bible as the Law from God, the update of the Bible as the book of Knowledge, Wisdom and Understanding, and the Summary of the Bible as the book of ...
                </p>
            </div>
          </div>
          
          {/* Bottom toolbar (inside frame) - Pill Design with MUI components */}
          <Box className="absolute bottom-0 left-0 right-0 w-full p-4 md:p-6 z-30">
            <Box
              className="w-full rounded-full py-3 px-4 md:px-8 flex items-center justify-between mx-auto max-w-4xl gap-4"
              sx={{
                boxShadow: "0 4px 12px rgba(0,0,0,0.1), inset 0 1px 2px rgba(255,255,255,0.7)", 
                backdropFilter: 'blur(5px)',
                backgroundColor: 'rgba(238, 237, 249, 0.95)',
              }}
            >
              
              {/* LEFT: Section title and book title - CLICKABLE (TOC) */}
              <Box 
                className="flex flex-col flex-shrink-0 min-w-0 pr-2 cursor-pointer"
                onClick={handleTocToggle}
                aria-expanded={isTocOpen}
                aria-controls="section-menu"
              >
                <Typography className="text-sm text-gray-700 font-semibold truncate flex items-center hover:text-gray-900 transition-colors">
                  {sectionTitle} 
                  <ArrowDropDown 
                    className={`ml-1 text-gray-500 transition-transform duration-300 ${arrowRotationClass}`} 
                    fontSize="small" 
                  />
                </Typography>
                <Typography className="text-xs text-gray-500 truncate">
                  {bookTitle}
                </Typography>
              </Box>
              
              {/* CENTER: Navigation Controls (Only Chevron Buttons remain) */}
              <Box className="flex items-center gap-6 md:gap-4 flex-shrink-0">
                  {/* Previous Page Icon (functional) */}
                  <ChevronIcon 
                      className={`${prevClasses} transform rotate-180`}
                      onClick={handlePrev}
                      disabled={prevDisabled}
                      aria-label="Previous Page"
                  />
                  
                  {/* Next Page Icon (functional) */}
                  <ChevronIcon 
                      className={nextClasses}
                      onClick={handleNext}
                      disabled={nextDisabled}
                      aria-label="Next Page"
                  />
              </Box>

              {/* RIGHT: Counter + Dropdown + Progress Bar (All devices) */}
              <Box 
                className="flex flex-col items-end flex-shrink-0 w-fit"
              >
                {/* Counter + Dropdown - CLICKABLE (TOC) */}
                <Box 
                  className="flex items-center justify-end text-sm text-gray-600 cursor-pointer w-full"
                  onClick={handleTocToggle}
                  aria-expanded={isTocOpen}
                  aria-controls="progress-menu"
                >
                  <Typography className="tabular-nums font-medium text-sm md:text-base flex items-center text-gray-700 hover:text-gray-900 transition-colors">
                    {currentPage} of {totalPages} 
                    <ArrowDropDown 
                      className={`ml-1 text-gray-500 transition-transform duration-300 ${arrowRotationClass}`} 
                      fontSize="small" 
                    />
                  </Typography>
                </Box>
                
                {/* Progress Bar (Now placed on the right under the counter for all sizes) */}
                <Box className="relative w-16 md:w-20 mt-1"> 
                  {/* Progress Bar Track */}
                  <Box className="w-full bg-gray-300 h-2 rounded-full" />
                  
                  {/* Dynamic Progress Fill (green line) */}
                  <Box 
                    className="absolute left-0 top-0 h-2 bg-[#3f913c] transition-all duration-700 ease-out rounded-full" 
                    style={{ width: progressBarWidth }}
                    role="progressbar"
                    aria-valuenow={currentPage}
                    aria-valuemin={0}
                    aria-valuemax={totalPages}
                  />
                
                  {/* Progress Marker Dot */}
                  <Box 
                    className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#3f913c] border-2 border-white shadow" 
                    style={{ left: progressBarWidth }}
                  />
                </Box>
              </Box>

            </Box>
          </Box>
        </div>
      </div>
    </main>
  );
}
