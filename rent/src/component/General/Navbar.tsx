"use client"
import React, { useState } from "react";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";
import PermIdentityIcon from "@mui/icons-material/PermIdentity";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import HomeIcon from "@mui/icons-material/Home";
import MenuIcon from "@mui/icons-material/Menu";
import Link from "next/link";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const hoverEffect = "relative cursor-pointer transition-colors duration-300 hover:text-blue-600 after:absolute after:bottom-[-4px] after:right-0 after:h-[2px] after:w-0 after:bg-blue-600 after:transition-all after:duration-300 hover:after:w-full";

  return (
    <div className="flex flex-col lg:flex-row justify-between items-center shadow-md py-4 px-4 lg:px-6 bg-white rounded-b-sm">
      <div className="flex justify-between items-center w-full lg:w-auto">
        <div className="flex items-center gap-1 font-bold text-lg ml-0 lg:ml-8">
          ملک یار <HomeIcon color="primary" />
        </div>

        <div className="flex items-center gap-2 lg:hidden">
          <IconButton className="hover:text-blue-600 transition-colors duration-300" sx={{ transition: 'all 0.3s', '&:hover': { backgroundColor: 'rgba(25, 118, 210, 0.08)' } }}>
            <FavoriteBorderIcon />
          </IconButton>
          <IconButton className="hover:text-blue-600 transition-colors duration-300" sx={{ transition: 'all 0.3s', '&:hover': { backgroundColor: 'rgba(25, 118, 210, 0.08)' } }}>
            <PermIdentityIcon />
          </IconButton>
          <IconButton onClick={() => setMenuOpen(!menuOpen)} className="lg:hidden">
            <MenuIcon />
          </IconButton>
        </div>
      </div>

      <div className="hidden lg:flex items-center gap-8 lg:mr-16 text-gray-700 font-medium">
        <Link href="/" className={hoverEffect}>
          <span>خانه</span>
        </Link>
        <span className={hoverEffect}>جست‌وجو</span>
        <span className={hoverEffect}>آگهی‌ها</span>
        <span className={hoverEffect}>مشاوران</span>
        <span className={hoverEffect}>وبلاگ</span>
        <span className={hoverEffect}>درباره ما</span>
      </div>

      <div className="hidden lg:flex items-center gap-2">
        <IconButton className="hover:text-blue-600 transition-colors duration-300" sx={{ transition: 'all 0.3s', '&:hover': { backgroundColor: 'rgba(25, 118, 210, 0.08)' } }}>
          <FavoriteBorderIcon />
        </IconButton>
        <IconButton className="hover:text-blue-600 transition-colors duration-300" sx={{ transition: 'all 0.3s', '&:hover': { backgroundColor: 'rgba(25, 118, 210, 0.08)' } }}>
          <PermIdentityIcon />
        </IconButton>
        <Button variant="contained" href="#contained-buttons" sx={{ borderRadius: '8px', boxShadow: 'none', transition: 'all 0.3s', '&:hover': { boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)', transform: 'translateY(-2px)' } }}>
          ثبت آگهی
        </Button>
      </div>

      {menuOpen && (
        <div className="flex flex-col items-center gap-6 w-full mt-6 lg:hidden text-gray-700 font-medium pb-4">
          <Link href="/" className={hoverEffect} onClick={() => setMenuOpen(false)}>
            <span>خانه</span>
          </Link>
          <span className={hoverEffect}>جست‌وجو</span>
          <span className={hoverEffect}>آگهی‌ها</span>
          <span className={hoverEffect}>مشاوران</span>
          <span className={hoverEffect}>وبلاگ</span>
          <span className={hoverEffect}>درباره ما</span>
          <Button variant="contained" href="#contained-buttons" sx={{ borderRadius: '8px', boxShadow: 'none', transition: 'all 0.3s', '&:hover': { boxShadow: '0 4px 12px rgba(25, 118, 210, 0.3)', transform: 'translateY(-2px)' }, mt: 2 }}>
            ثبت آگهی
          </Button>
        </div>
      )}
    </div>
  );
};

export default Navbar;