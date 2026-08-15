"use client";

import React, { useState } from "react";
import Image from "next/image";
import Button from "@mui/material/Button";
import IconButton from "@mui/material/IconButton";

import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import ReplyIcon from "@mui/icons-material/Reply";
import BedIcon from "@mui/icons-material/Bed";
import BathtubIcon from "@mui/icons-material/Bathtub";
import DirectionsCarIcon from "@mui/icons-material/DirectionsCar";
import SquareFootIcon from "@mui/icons-material/SquareFoot";
import CalendarMonthIcon from "@mui/icons-material/CalendarMonth";
import StairsIcon from "@mui/icons-material/Stairs";
import PhoneIcon from "@mui/icons-material/Phone";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import StarIcon from "@mui/icons-material/Star";

const Page = () => {
  const [isLiked, setIsLiked] = useState(false);

  const houseSpecs = [
    {
      icon: <SquareFootIcon />,
      text: "۹۰ متر مربع",
    },
    {
      icon: <BedIcon />,
      text: "۲ خوابه",
    },
    {
      icon: <BathtubIcon />,
      text: "۲ سرویس",
    },
    {
      icon: <DirectionsCarIcon />,
      text: "۱ پارکینگ",
    },
    {
      icon: <CalendarMonthIcon />,
      text: "ساخت ۱۴۰۲",
    },
    {
      icon: <StairsIcon />,
      text: "طبقه ۳",
    },
  ];

  return (
    <div
      dir="rtl"
      className="flex min-h-screen w-full flex-col bg-gray-50 font-sans my-10"
    >
      <div className="relative h-80 w-full sticky top-0">
        <Image
          src="/images/404.png"
          alt="آپارتمان"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />

        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/20" />

        <IconButton
          onClick={() => setIsLiked((prev) => !prev)}
          aria-label={isLiked ? "حذف از علاقه‌مندی" : "افزودن به علاقه‌مندی"}
          sx={{
            position: "absolute",
            top: 16,
            right: 16,
            width: 46,
            height: 46,
            backgroundColor: "rgba(255,255,255,0.35)",
            backdropFilter: "blur(6px)",
            boxShadow: 2,
            "&:hover": {
              backgroundColor: "rgba(255,255,255,0.55)",
            },
          }}
        >
          {isLiked ? (
            <FavoriteIcon
              sx={{
                color: "#ef4444",
                fontSize: 30,
              }}
            />
          ) : (
            <FavoriteBorderIcon
              sx={{
                color: "#ffffff",
                fontSize: 30,
              }}
            />
          )}
        </IconButton>

        <IconButton
          aria-label="اشتراک‌گذاری"
          sx={{
            position: "absolute",
            top: 16,
            left: 16,
            width: 46,
            height: 46,
            backgroundColor: "rgba(255,255,255,0.35)",
            backdropFilter: "blur(6px)",
            boxShadow: 2,
            "&:hover": {
              backgroundColor: "rgba(255,255,255,0.55)",
            },
          }}
        >
          <ReplyIcon
            sx={{
              color: "#ffffff",
              fontSize: 30,
            }}
          />
        </IconButton>
      </div>

      <div className="z-10 -mt-6 flex flex-grow flex-col gap-6 rounded-t-3xl bg-white p-4 shadow-lg">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">
            آپارتمان 90 متری
          </h2>

          <p className="mt-2 text-gray-600">
            ۳ خوابه، نوساخت، با بهترین امکانات
          </p>

          <p className="mt-1 text-sm text-gray-400">
            زعفرانیه، تهران
          </p>
        </div>

        <hr className="border-gray-100" />

        <div className="grid grid-cols-6 gap-2 text-center">
          {houseSpecs.map((spec, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center gap-1"
            >
              {React.cloneElement(spec.icon, {
                sx: {
                  fontSize: 28,
                  color: "#6b7280",
                },
              })}

              <span className="text-xs font-medium text-gray-600">
                {spec.text}
              </span>
            </div>
          ))}
        </div>

        <hr className="border-gray-100" />

        <div>
          <h3 className="mb-2 font-bold text-gray-800">
            توضیحات
          </h3>

          <p className="text-justify text-sm leading-7 text-gray-600">
            این واحد با نورگیری عالی، کف پارکت و کابینت‌های MDF در
            بهترین موقعیت محله قرار دارد. دارای آسانسور و پارکینگ
            اختصاصی می‌باشد و آماده تحویل فوری است.
          </p>
        </div>

        <hr className="border-gray-100" />

        <div className="flex flex-row-reverse items-center justify-between">
          <Button
            variant="contained"
            color="primary"
            endIcon={<PhoneIcon />}
            sx={{
              borderRadius: 2,
              px: 3,
              py: 1.5,
              fontWeight: "bold",
            }}
          >
            تماس
          </Button>

          <div className="flex items-center gap-2">
            <AccountCircleIcon
              sx={{
                fontSize: 50,
                color: "gray",
              }}
            />

            <div className="flex flex-col">
              <span className="text-sm font-semibold text-gray-800">
                علی رضایی
              </span>

              <div className="flex items-center gap-1">
                <StarIcon
                  sx={{
                    fontSize: 16,
                    color: "#f59e0b",
                  }}
                />

                <span className="text-xs text-gray-600">
                  ۴.۸
                </span>
              </div>

              <span className="text-xs font-medium text-blue-600">
                مشاور املاک
              </span>
            </div>
          </div>
        </div>

        <div className="mt-4">
          <Button
            variant="contained"
            fullWidth
            sx={{
              py: 1.5,
              borderRadius: 2,
              fontWeight: "bold",
            }}
          >
            درخواست بازدید
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Page;