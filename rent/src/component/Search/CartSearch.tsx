"use client";

import React from "react";
import Image from "next/image";

import LocationOnOutlinedIcon from "@mui/icons-material/LocationOnOutlined";
import BedOutlinedIcon from "@mui/icons-material/BedOutlined";
import CropFreeOutlinedIcon from "@mui/icons-material/CropFreeOutlined";

const CartSearch = () => {
  return (
    <div
      dir="rtl"
      className="flex w-full overflow-hidden rounded-2xl bg-white shadow-md"
    >
      <div className="relative h-64 w-2/5 shrink-0">
        <Image
          src="/images/house.jpg"
          alt="خانه"
          fill
          className="object-cover"
        />
      </div>

      <div className="flex w-3/5 flex-col justify-between p-5">
        <div>
          <p className="mb-2 text-sm text-gray-500">
            تهران، سعادت آباد
          </p>

          <h3 className="mb-3 text-xl font-bold text-gray-800">
            آپارتمان مدرن و زیبا
          </h3>

          <h2 className="text-xl font-bold text-blue-700">
            ۵,۸۰۰,۰۰۰,۰۰۰ تومان
          </h2>
        </div>

        <div className="mt-6 border-t border-gray-100 pt-4">
          <div className="flex items-center justify-between text-sm text-gray-500">
            <div className="flex items-center gap-1.5">
              <LocationOnOutlinedIcon sx={{ fontSize: 18 }} />
              <span>سعادت آباد</span>
            </div>

            <div className="flex items-center gap-1.5">
              <BedOutlinedIcon sx={{ fontSize: 18 }} />
              <span>۲ خواب</span>
            </div>

            <div className="flex items-center gap-1.5">
              <CropFreeOutlinedIcon sx={{ fontSize: 18 }} />
              <span>۱۲۰ متر</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartSearch;