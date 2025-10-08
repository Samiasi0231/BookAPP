"use client";
import React from "react";
import Image from "next/image";
import BookIcon from "@mui/icons-material/Book";
import { Box, Typography, Button } from "@mui/material";

const BOOK_ITEMS = [
  {
    id: 1,
    description: "The Message",
    image: "/image 12.svg",
  },
  {
    id: 2,
    description: "Book of Revelation",
    image: "/single books rev 2.svg",
  },
  {
    id: 3,
    description: "Sign No. 1",
    image: "/sign no.1 3.svg",
  },
];

const PRIMARY_GREEN = "#4CAF50";

const HomeView = () => (
  <Box className="md:p-8 bg-[#F6F7FB] min-h-full">
    {/* Title (keep only one) */}
<Box className="hidden md:flex items-center mb-10">
  <BookIcon className="text-xl text-green-600 mr-2" />
  <Typography
    variant="h6"
    className="font-semibold text-gray-800"
  >
    The LAST MESSAGE from GOD
  </Typography>
</Box>


    {/* Grid layout for cards */}
    <Box className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {BOOK_ITEMS.map((item) => (
        <Box
          key={item.id}
          // 👇 flex-col on desktop, flex-row on mobile
          className="group overflow-hidden rounded-xl bg-[#FFFFFF] transition duration-300 cursor-pointer flex flex-row md:flex-col justify-between p-4"
        >
          {/* Image */}
          <Box className="flex-1 flex items-center justify-center p-2 md:p-4">
            <Image
              src={item.image}
              alt={item.description}
              width={300}
              height={300}
              className="object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Box>

          {/* Button */}
          <Box className="flex items-center justify-center md:justify-end p-2 md:p-4">
            <Button
              variant="contained"
              style={{
                backgroundColor: PRIMARY_GREEN,
                borderRadius: "9999px",
                padding: "6px 20px",
                textTransform: "none",
              }}
              className="text-white font-semibold hover:bg-green-700 shadow-md hover:shadow-lg transition-all"
            >
              Start Reading
            </Button>
          </Box>
        </Box>
      ))}
    </Box>
  </Box>
);

export default HomeView;
