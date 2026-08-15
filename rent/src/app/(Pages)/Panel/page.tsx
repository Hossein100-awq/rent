"use client";

import React from "react";
import {
  Card,
  CardActionArea,
  CardContent,
  Typography,
  Avatar,
  Divider,
} from "@mui/material";

import DatePicker from "react-multi-date-picker";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import SideBar from "@/component/Panel/SideBar";

const visits = [
  {
    id: 1,
    name: "علی رضایی",
    title: "بازدید از آپارتمان سعادت آباد",
    time: "10:30",
    image: "/images/avatar1.jpg",
  },
  {
    id: 2,
    name: "محمد احمدی",
    title: "بازدید از ویلای شمال",
    time: "12:00",
    image: "/images/avatar2.jpg",
  },
  {
    id: 3,
    name: "سارا محمدی",
    title: "بازدید از دفتر کار",
    time: "14:30",
    image: "/images/avatar3.jpg",
  },
];

const Page = () => {
  return (
    <div className="flex w-full min-h-screen bg-gray-50" dir="rtl">
      <div className="flex-1 flex flex-col p-6 md:p-8 overflow-y-auto">
        <div className="relative text-right pb-4 mb-6 after:absolute after:bottom-0 after:right-0 after:h-[1px] after:w-full after:bg-gray-300 after:shadow-[0_2px_4px_rgba(0,0,0,0.15)]">
          <h2 className="text-xl font-bold text-gray-800">پنل مشاوره</h2>
        </div>

        <div className="flex flex-col gap-4 mb-6">
          <div className="text-right font-bold text-gray-700">نمای کلی</div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            <Card sx={{ width: "100%", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)" }}>
              <CardActionArea>
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography gutterBottom variant="h6" component="div">
                    آگهی امروز
                  </Typography>
                  <Typography variant="h5" sx={{ color: "primary.main", fontWeight: "bold" }}>
                    15
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card sx={{ width: "100%", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)" }}>
              <CardActionArea>
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography gutterBottom variant="h6" component="div">
                    بازدید امروز
                  </Typography>
                  <Typography variant="h5" sx={{ color: "success.main", fontWeight: "bold" }}>
                    3
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card sx={{ width: "100%", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)" }}>
              <CardActionArea>
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography gutterBottom variant="h6" component="div">
                    درخواست جدید
                  </Typography>
                  <Typography variant="h5" sx={{ color: "warning.main", fontWeight: "bold" }}>
                    3
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>

            <Card sx={{ width: "100%", boxShadow: "0 4px 6px -1px rgba(0,0,0,0.05)" }}>
              <CardActionArea>
                <CardContent sx={{ textAlign: "center" }}>
                  <Typography gutterBottom variant="h6" component="div">
                    درخواست مشتریان
                  </Typography>
                  <Typography variant="h5" sx={{ color: "info.main", fontWeight: "bold" }}>
                    15
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-6 gap-4 mt-2">
          <div className="lg:col-span-2">
            <div className="rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
              <h3 className="text-right font-bold mb-4 text-gray-800">
                درخواست های جدید
              </h3>

              <div dir="rtl">
                <DatePicker
                  calendar={persian}
                  locale={persian_fa}
                  calendarPosition="bottom-right"
                  inputClass="w-full h-12 border border-gray-300 rounded-lg px-3 text-right outline-none focus:border-blue-400 transition"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col w-full">
            <div className="w-full flex items-center gap-4 mb-4">
              <span className="whitespace-nowrap font-bold text-gray-800">
                تقویم بازدید
              </span>
              <hr className="flex-1 border-t border-gray-300" />
            </div>

            <div className="w-full rounded-xl border border-gray-200 bg-white shadow-sm overflow-hidden">
              {visits.map((visit, index) => (
                <React.Fragment key={visit.id}>
                  <div className="flex items-center gap-3 p-4 hover:bg-gray-50 transition cursor-pointer">
                    <Avatar
                      src={visit.image}
                      alt={visit.name}
                      sx={{
                        width: 42,
                        height: 42,
                        flexShrink: 0,
                      }}
                    >
                      {visit.name.charAt(0)}
                    </Avatar>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-3">
                        <h4 className="font-bold text-sm text-gray-800 truncate">
                          {visit.name}
                        </h4>
                        <span className="text-xs text-gray-400 whitespace-nowrap">
                          {visit.time}
                        </span>
                      </div>
                      <p className="text-xs text-gray-500 mt-1 truncate">
                        {visit.title}
                      </p>
                    </div>
                  </div>

                  {index < visits.length - 1 && <Divider />}
                </React.Fragment>
              ))}
            </div>

            <div className="w-full flex justify-end mt-4">
              <button className="text-blue-500 hover:text-blue-600 font-bold text-sm transition">
                مشاهده همه
              </button>
            </div>
          </div>
        </div>
      </div>

      <SideBar />
    </div>
  );
};

export default Page;