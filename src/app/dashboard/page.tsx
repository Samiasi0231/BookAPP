"use client";

import React, { useState } from "react";
import { Box, Typography, IconButton, useMediaQuery, useTheme } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import BookIcon from "@mui/icons-material/Book";
import Sidebar from "@/app/dashboard/components/sidebar";
import HomeView from "@/app/dashboard/homeview";
import MessageView from "@/app/dashboard/messageView"
import SignoneView from "@/app/dashboard/signoneView"
import SigntwoView from "@/app/dashboard/signtwoView"

const SIDEBAR_WIDTH = "256px";

export default function DashboardPage() {
  const [activeContent, setActiveContent] = useState("home");
  const [isDrawerOpen, setDrawerOpen] = useState(false);

  const theme = useTheme();
 const isMobile = useMediaQuery(theme.breakpoints.down("md"));

  const renderContent = () => {
    switch (activeContent) {
      case "home":
        return <HomeView />;
        case "message":
        return <MessageView />;
         case "SignoneView":
        return <SignoneView/>;
         case "SigntwoView":
        return <SigntwoView />;
      default:
        return (
          <Box className="p-8">
            <Typography variant="h4">{activeContent} content here</Typography>
          </Box>
        );
    }
  };

  return (
    <Box className="flex min-h-screen bg-[#F6F7FB]">
      {/* Sidebar */}
      <Sidebar
        activeItem={isMobile ? (isDrawerOpen ? "drawer_open" : activeContent) : activeContent}
        setActiveItem={(id) => {
          setActiveContent(id);
          setDrawerOpen(false);
        }}
        isMobile={isMobile}
        onClose={() => setDrawerOpen(false)}
      />

      {/* Main Content */}
      <Box
        className="flex-1 flex flex-col transition-all"
        style={{ marginLeft: !isMobile && window.innerWidth >= 1024 ? SIDEBAR_WIDTH : 0 }}
      >
        {/* Mobile Header */}
        {isMobile && (
          <Box className="flex items-center justify-between p-4 bg-white shadow-md sticky top-0 z-10">
            <Box className="flex items-center">
              <BookIcon className="text-xl text-green-600 mr-2" />
              <Typography variant="h6" className="font-semibold text-nowrap text-gray-800">
                The LAST MESSAGE from GOD
              </Typography>
            </Box>
            <IconButton onClick={() => setDrawerOpen(true)} color="primary">
              <MenuIcon />
            </IconButton>
          </Box>
        )}

        {/* Render Content */}
        {renderContent()}
      </Box>
    </Box>
  );
}
