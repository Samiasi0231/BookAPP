
import React, { useMemo, useState } from 'react';
import IconButton from '@mui/material/IconButton';
import CloseIcon from '@mui/icons-material/Close';
import { ArrowDropDown } from "@mui/icons-material";
import { Box, Button, Typography } from "@mui/material";

const currentData = {
  sectionTitle: "Section 1.0",
  bookTitle: "From The Messenger",
  currentPage: 2,
  totalPages: 40,
};

const tocData = [
  { id: "1.0", title: "Section 1.0", subtitle: "From The Messenger" },
  { id: "1.1", title: "Section 1.1", subtitle: "Content" },
  { id: "2.0", title: "Section 2.0", subtitle: "About This Message" },
  { id: "3.0", title: "Section 3.0", subtitle: "The Last Message From God" },
  { id: "3.1", title: "Section 3.1", subtitle: "Message No. 1" },
  { id: "3.2", title: "Section 3.2", subtitle: "Message No. 2" },
];

export default function SignoneView({ selectedIndex = 2 }) {
  const { sectionTitle, bookTitle, currentPage, totalPages } = currentData;
  const [isTocOpen, setIsTocOpen] = useState(false);

  const progressPercentage = useMemo(() => {
    if (totalPages === 0) return 0;
    const percentage = (currentPage / totalPages) * 100;
    return Math.min(100, Math.max(0, percentage)); 
  }, [currentPage, totalPages]);

  const progressBarWidth = `${progressPercentage}%`;
  const knobPosition = `${progressPercentage}%`;

  const currentSectionId = sectionTitle.split(" ")[1];
  const arrowRotationClass = isTocOpen ? "rotate-180" : "rotate-0";

  const handleTocToggle = () => setIsTocOpen((prev) => !prev);
  const handleCloseToc = () => setIsTocOpen(false);

  return (
    <Box className="bg-[#FFFFFF] min-h-full">
      <div className="bg-white relative py-8 md:px-10 md:py-16 flex flex-col items-center min-h-[70vh] md:min-h-[78vh]">
        {/* Mobile-only close button top-right */}
        <div className="md:hidden absolute top-3 right-3">
          <IconButton size="small" className="bg-white shadow">
            <CloseIcon fontSize="small" />
          </IconButton>
        </div>

        {/* tiny top header */}
        <div className="w-full text-center text-xs text-gray-400 mb-20 md:mb-12 font-serif tracking-wide">
          The Last Message From God
        </div>

        {/* Centered content area */}
        <div className="w-full flex-1 flex flex-col items-center justify-center text-center mt-24 ">
          <h3 className="text-xl md:text-2xl text-gray-800 font-serif font-bold mb-2 tracking-widest">SECTION ONE</h3>
          <p className="text-lg md:text-xl text-gray-700 italic mb-12 font-serif">From The Messenger</p>

          <Button
            variant="contained"
            sx={{ borderRadius: "9999px" }}
            className="bg-[#3f913c] hover:bg-[#378032] px-10 normal-case shadow-lg hover:shadow-xl transition-all duration-200 text-lg font-semibold"
          >
            Continue Reading
          </Button>
        </div>

        {/* Bottom toolbar */}
        <Box className="w-full mt-10">
          <Box className="w-full bg-[#EEEDF9A6] rounded-full py-3 px-4 md:px-8 flex items-center justify-between gap-4"
               sx={{ boxShadow: "inset 0 1px 2px rgba(0,0,0,0.05)" }}>
            {/* LEFT: Section title and book title */}
            <button
              onClick={handleTocToggle}
              aria-expanded={isTocOpen}
              aria-controls="section-menu"
              className="flex flex-col flex-shrink-0 min-w-0 pr-2 text-left"
            >
              <Typography className={`text-sm text-gray-500 font-semibold truncate flex items-center ${arrowRotationClass}`}>
                {sectionTitle} <ArrowDropDown className={`ml-1 transition-transform ${arrowRotationClass}`} />
              </Typography>
              <Typography className="text-xs text-gray-500 truncate">{bookTitle}</Typography>
            </button>

            {/* RIGHT: Counter + Progress */}
            <Box className="flex flex-col items-end flex-shrink-0 gap-1 flex-1 px-3 md:px-6">
              <Box className="flex items-center justify-end gap-2 text-sm text-gray-600 w-full">
                <Typography className="tabular-nums font-medium text-sm md:text-base">
                  {currentPage} of {totalPages} <ArrowDropDown />
                </Typography>
              </Box>

              <Box className="relative w-30">
                <Box className="w-full bg-[#FFFFFF] h-2 rounded-full" />
                <Box
                  className="absolute left-0 top-0 h-2 rounded-full bg-[#3f913c] transition-all duration-700 ease-out"
                  style={{ width: progressBarWidth }}
                />
                <Box
                  className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
                  style={{ left: knobPosition }}
                >
                  <Box className="w-2.5 h-2.5 rounded-full bg-[#3f913c] border-2 border-white shadow" />
                </Box>
              </Box>
            </Box>
          </Box>

          {/* TOC Dropdown */}
          {isTocOpen && (
            <div className="absolute bottom-20 left-4 z-20 w-64 bg-white rounded-xl shadow-2xl p-4 border border-gray-100 max-h-[70vh] overflow-y-auto">
              {tocData.map((item) => (
                <div
                  key={item.id}
                  onClick={handleCloseToc}
                  className={`py-3 px-3 cursor-pointer rounded-lg transition-colors ${
                    item.id === currentSectionId
                      ? "bg-[#EEEDF9] border-l-4 border-indigo-600"
                      : "hover:bg-gray-50"
                  }`}
                >
                  <p className={`text-lg font-semibold ${item.id === currentSectionId ? "text-gray-900" : "text-gray-600"}`}>
                    {item.title}
                  </p>
                  <p className={`text-sm ${item.id === currentSectionId ? "text-gray-700" : "text-gray-400"}`}>
                    {item.subtitle}
                  </p>
                </div>
              ))}
            </div>
          )}
        </Box>
      </div>
    </Box>
  );
}

