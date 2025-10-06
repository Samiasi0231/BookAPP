"use client";
import React from "react";
import { Box, Typography } from "@mui/material";
import { NavItemProps } from "./types";

const NavItem: React.FC<NavItemProps> = ({ icon: Icon, label, isActive = false, onClick }) => {
  const baseClasses =
    "flex items-center space-x-3 p-3 text-sm font-medium rounded-lg transition-colors duration-200 cursor-pointer";

  // 👇 Green highlight for active item
  const activeClasses = "bg-green-600 text-green-700 font-semibold shadow-sm";
  const inactiveClasses = "text-gray-600 hover:bg-gray-100 hover:text-green-600";

  return (
    <Box
      onClick={onClick}
      className={`${baseClasses} ${isActive ? activeClasses : inactiveClasses}`}
    >
      <Icon className={`w-5 h-5 ${isActive ? " text-white" : "text-gray-500"}`} />
      <Typography
        component="span"
        className={`${isActive ? "text-white" : "text-gray-700"}`}
      >
        {label}
      </Typography>
    </Box>
  );
};

export default NavItem;
