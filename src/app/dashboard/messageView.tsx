
import React from 'react';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import ArrowForwardIosIcon from '@mui/icons-material/ArrowForwardIos';
import CloseIcon from '@mui/icons-material/Close';


export default function ResponsiveReader({ selectedIndex = 2 }) {
  return (
   
      <main className="flex-1 p-4 md:p-8">
        <div className="max-w-[940px] mx-auto">
            {/* Document frame */}
            <div className="bg-white border border-gray-200 shadow-sm rounded-sm
                            relative px-6 py-8 md:px-10 md:py-16 flex flex-col items-center
                            min-h-[70vh] md:min-h-[78vh]">
              {/* Mobile-only close button top-right */}
              <div className="md:hidden absolute top-3 right-3">
                <IconButton size="small" className="bg-white shadow">
                  <CloseIcon fontSize="small" />
                </IconButton>
              </div>

              {/* tiny top header */}
              <div className="w-full text-center text-xs text-gray-400 mb-8 md:mb-12">
                The Last Message From God
              </div>

              {/* Centered content area */}
              <div className="w-full flex-1 flex flex-col items-center justify-center">
                <h3 className="text-sm md:text-base font-semibold mb-2">SECTION ONE</h3>
                <p className="text-sm md:text-base italic mb-8">From The Messenger</p>

                <Button
                  variant="contained"
                  className="bg-[#3f913c] hover:bg-[#378032] rounded-full px-8 py-2 normal-case shadow-none"
                >
                  Continue Reading
                </Button>
              </div>

              {/* Bottom toolbar (inside frame) */}
              <div className="w-full mt-8 border-t border-gray-200 pt-3">
                <div className="flex items-center justify-between gap-4">
                  {/* left: section title (compact on mobile) */}
                  <div className="flex flex-col">
                    <div className="text-sm">Section 1.0</div>
                    <div className="text-xs text-gray-500 hidden md:block">From The Messenger</div>
                    <div className="text-xs text-gray-500 md:hidden">From The Messenger</div>
                  </div>

                  {/* progress bar area */}
                  <div className="flex-1 px-3 md:px-6">
                    <div className="relative">
                      <div className="w-full bg-gray-200 h-3 rounded-full" />
                      <div className="absolute left-0 top-0 h-3 rounded-full w-1/5 bg-[#3f913c]" />
                      {/* knob at 20% */}
                      <div className="absolute left-[20%] top-1/2 -translate-y-1/2 -translate-x-1/2">
                        <div className="w-3 h-3 rounded-full bg-[#3f913c] border-2 border-white shadow" />
                      </div>
                    </div>
                  </div>

                  {/* right: counter + next */}
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="hidden md:block">2 of 40</div>
                    <div className="md:hidden text-xs">2 of 40</div>
                    <IconButton size="small" className="p-1">
                      <ArrowForwardIosIcon fontSize="small" />
                    </IconButton>
                  </div>
                </div>
              </div>
            </div>
          

          {/* small measurement label as in screenshot (optional) */}
          <div className="mt-2 text-center text-xs text-blue-500 hidden md:block">897 × 804</div>
        </div>
      </main>
  
  );
}
