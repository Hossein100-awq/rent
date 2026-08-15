"use client";

import React from "react";
import DashboardIcon from "@mui/icons-material/Dashboard";
import HomeWorkIcon from "@mui/icons-material/HomeWork";
import AddHomeIcon from "@mui/icons-material/AddHome";
import ListAltIcon from "@mui/icons-material/ListAlt";
import FavoriteIcon from "@mui/icons-material/Favorite";
import PeopleIcon from "@mui/icons-material/People";
import ChatIcon from "@mui/icons-material/Chat";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import SettingsIcon from "@mui/icons-material/Settings";
import LogoutIcon from "@mui/icons-material/Logout";

const SideBar = () => {
  const menuItems = [
    {
      title: "داشبورد",
      icon: <DashboardIcon fontSize="small" />,
      active: true,
    },
    {
      title: "ملک‌های من",
      icon: <HomeWorkIcon fontSize="small" />,
    },
    {
      title: "ثبت ملک",
      icon: <AddHomeIcon fontSize="small" />,
    },
    {
      title: "لیست ملک‌ها",
      icon: <ListAltIcon fontSize="small" />,
    },
    {
      title: "علاقه‌مندی‌ها",
      icon: <FavoriteIcon fontSize="small" />,
    },
    {
      title: "مشتریان",
      icon: <PeopleIcon fontSize="small" />,
    },
    {
      title: "پیام‌ها",
      icon: <ChatIcon fontSize="small" />,
    },
    {
      title: "اعلان‌ها",
      icon: <NotificationsIcon fontSize="small" />,
    },
    {
      title: "پروفایل",
      icon: <AccountCircleIcon fontSize="small" />,
    },
    {
      title: "تنظیمات",
      icon: <SettingsIcon fontSize="small" />,
    },
  ];

  return (
    <aside
      dir="rtl"
      className="flex h-screen w-[210px] flex-col rounded-l-md bg-[#071b30] px-3 py-5 text-white shadow-lg"
    >
      <div className="mb-7 flex flex-col items-center">
        <span className="text-[15px] font-bold">پنل مشاور</span>
      </div>

      <nav className="flex flex-1 flex-col gap-1">
        {menuItems.map((item) => (
          <button
            key={item.title}
            type="button"
            className={`flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-[12px] transition-all ${
              item.active
                ? "bg-[#5146e5] text-white"
                : "text-gray-300 hover:bg-white/10 hover:text-white"
            }`}
          >
            <span className="flex items-center justify-center">
              {item.icon}
            </span>

            <span className="flex-1 text-right whitespace-nowrap">
              {item.title}
            </span>
          </button>
        ))}
      </nav>

      <div className="border-t border-white/10 pt-3">
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-[12px] text-gray-300 transition-all hover:bg-white/10 hover:text-white"
        >
          <LogoutIcon fontSize="small" />
          <span>خروج از حساب</span>
        </button>
      </div>
    </aside>
  );
};

export default SideBar;