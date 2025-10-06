"use client";
import React from "react";
import {
  Box,
  Typography,
  IconButton,
  Drawer,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import DashboardIcon from "@mui/icons-material/Dashboard";
import BookIcon from "@mui/icons-material/Book";
import SettingsIcon from "@mui/icons-material/Settings";
import NavItem from "@/app/dashboard/components/navitems";
import { SidebarProps } from "./types";
import Image from "next/image";
const SIDEBAR_WIDTH = "256px";

const Sidebar: React.FC<SidebarProps> = ({
  activeItem,
  setActiveItem,
  isMobile,
  onClose,
}) => {
  const navItems = [
    { id: "home", label: "Home", icon: DashboardIcon },
    { id: "message", label: "The Message", icon: BookIcon },
    { id: "sign1", label: "Sign No 1", icon: BookIcon },
    { id: "sign2", label: "Sign No 2", icon: BookIcon },
  ];

  const sidebarContent = (
    <Box className="h-full w-64 bg-[#F6F7FB] shadow-xl flex flex-col justify-between">
      {/* Logo */}
     <Box className="flex justify-center items-center p-6 border-b border-gray-100 relative">
  <Image
    src="/Rectangle (1).svg"
    alt="Logo"
    width={100}
    height={100}
  />
      
       {isMobile && (
  <IconButton onClick={onClose} className="ml-auto text-gray-500 hidden">
    <CloseIcon />
  </IconButton>
)}

      </Box>

      {/* Navigation */}
      <Box className="p-4 space-y-1">
        {navItems.map((item) => (
          <NavItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            isActive={activeItem === item.id}
            onClick={() => {
              setActiveItem(item.id);
              if (isMobile) onClose();
            }}
          />
        ))}
      </Box>

      {/* Placeholder Ad */}
      <Box className="p-4 flex flex-col items-center">
        <Image
          src="/Group 1723.svg"
          alt="Ad Placeholder"
           width={40}         
          height={40}
          className="w-full h-auto object-cover rounded-lg shadow-md mb-4"
        />
      </Box>

      {/* Profile */}
      <Box className="p-4 border-t border-gray-100">
        <NavItem
          icon={SettingsIcon}
          label="Profile"
          isActive={activeItem === "profile"}
          onClick={() => setActiveItem("profile")}
        />
      </Box>
    </Box>
  );

  if (!isMobile) {
    return (
      <Box
        className="hidden lg:flex fixed top-0 left-0 h-screen"
        style={{ width: SIDEBAR_WIDTH }}
      >
        {sidebarContent}
      </Box>
    );
  }

  return (
    <Drawer
      anchor="left"
      open={activeItem === "drawer_open"}
      onClose={onClose}
      ModalProps={{ keepMounted: true }}
    >
      {sidebarContent}
    </Drawer>
  );
};

export default Sidebar;
