"use client";

import React from "react";
import {
  FormControl,
  Select,
  MenuItem,
  TextField,
  Button,
} from "@mui/material";

import PersonOutlinedIcon from "@mui/icons-material/PersonOutlined";
import HomeWorkOutlinedIcon from "@mui/icons-material/HomeWorkOutlined";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import CheckCircleOutlinedIcon from "@mui/icons-material/CheckCircleOutlined";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";

const steps = [
  {
    label: "اطلاعات شخصی",
    icon: <PersonOutlinedIcon fontSize="small" />,
  },
  {
    label: "اطلاعات ملک",
    icon: <HomeWorkOutlinedIcon fontSize="small" />,
  },
  {
    label: "جزئیات آگهی",
    icon: <AssignmentOutlinedIcon fontSize="small" />,
  },
  {
    label: "تکمیل",
    icon: <CheckCircleOutlinedIcon fontSize="small" />,
  },
];

const Page = () => {
  return (
    <div dir="rtl" className="flex min-h-screen flex-col bg-gray-50">
      <div className="px-4 py-10 sm:px-8">
        <span className="text-lg font-bold text-gray-800">
          ثبت آگهی جدید
        </span>

        <div className="my-10">
          <div className="flex w-full items-start justify-between">
            {steps.map((step, index) => (
              <div
                key={step.label}
                className="relative flex flex-1 flex-col items-center"
              >
                <div
                  className={`relative z-10 flex h-9 w-9 items-center justify-center rounded-full border ${
                    index === 1
                      ? "border-[#4f46e5] bg-[#4f46e5] text-white"
                      : "border-gray-300 bg-white text-gray-400"
                  }`}
                >
                  {step.icon}
                </div>

                <span
                  className={`mt-2 whitespace-nowrap text-xs ${
                    index === 1
                      ? "font-bold text-[#4f46e5]"
                      : "text-gray-500"
                  }`}
                >
                  {step.label}
                </span>

                {index < steps.length - 1 && (
                  <div className="absolute right-1/2 top-[18px] h-px w-full bg-gray-200" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-5xl flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-lg sm:p-8">
          <div className="mb-8 text-right">
            <span className="text-base font-bold text-gray-800">
              اطلاعات ملک
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <FormControl fullWidth size="small">
              <Select
                displayEmpty
                defaultValue=""
                IconComponent={ExpandMoreIcon}
                renderValue={(value) =>
                  value === "" ? (
                    <span className="text-gray-500">نوع معامله</span>
                  ) : (
                    value
                  )
                }
                sx={{
                  height: "42px",
                  borderRadius: "6px",
                  "& .MuiSelect-select": {
                    textAlign: "right",
                    paddingRight: "14px",
                    paddingLeft: "40px",
                  },
                  "& .MuiSelect-icon": {
                    left: "12px",
                    right: "auto",
                    color: "#666",
                  },
                }}
              >
                <MenuItem value="فروش">فروش</MenuItem>
                <MenuItem value="اجاره">اجاره</MenuItem>
                <MenuItem value="رهن">رهن</MenuItem>
                <MenuItem value="رهن و اجاره">رهن و اجاره</MenuItem>
              </Select>
            </FormControl>

            <FormControl fullWidth size="small">
              <Select
                displayEmpty
                defaultValue=""
                IconComponent={ExpandMoreIcon}
                renderValue={(value) =>
                  value === "" ? (
                    <span className="text-gray-500">نوع ملک</span>
                  ) : (
                    value
                  )
                }
                sx={{
                  height: "42px",
                  borderRadius: "6px",
                  "& .MuiSelect-select": {
                    textAlign: "right",
                    paddingRight: "14px",
                    paddingLeft: "40px",
                  },
                  "& .MuiSelect-icon": {
                    left: "12px",
                    right: "auto",
                    color: "#666",
                  },
                }}
              >
                <MenuItem value="آپارتمان">آپارتمان</MenuItem>
                <MenuItem value="ویلا">ویلا</MenuItem>
                <MenuItem value="خانه">خانه</MenuItem>
                <MenuItem value="دفتر کار">دفتر کار</MenuItem>
                <MenuItem value="مغازه">مغازه</MenuItem>
              </Select>
            </FormControl>

            <div className="sm:col-span-2">
              <TextField
                fullWidth
                size="small"
                placeholder="عنوان ملک"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    height: "42px",
                    borderRadius: "6px",
                  },
                  "& input": {
                    textAlign: "right",
                  },
                  "& input::placeholder": {
                    color: "#777",
                    opacity: 1,
                  },
                }}
              />
            </div>

            <FormControl fullWidth size="small">
              <Select
                displayEmpty
                defaultValue=""
                IconComponent={ExpandMoreIcon}
                renderValue={(value) =>
                  value === "" ? (
                    <span className="text-gray-500">شهر</span>
                  ) : (
                    value
                  )
                }
                sx={{
                  height: "42px",
                  borderRadius: "6px",
                  "& .MuiSelect-select": {
                    textAlign: "right",
                    paddingRight: "14px",
                    paddingLeft: "40px",
                  },
                  "& .MuiSelect-icon": {
                    left: "12px",
                    right: "auto",
                    color: "#666",
                  },
                }}
              >
                <MenuItem value="تهران">تهران</MenuItem>
                <MenuItem value="مشهد">مشهد</MenuItem>
                <MenuItem value="رشت">رشت</MenuItem>
                <MenuItem value="تبریز">تبریز</MenuItem>
                <MenuItem value="اصفهان">اصفهان</MenuItem>
              </Select>
            </FormControl>

            <TextField
              fullWidth
              size="small"
              placeholder="متراژ"
              sx={{
                "& .MuiOutlinedInput-root": {
                  height: "42px",
                  borderRadius: "6px",
                },
                "& input": {
                  textAlign: "right",
                },
                "& input::placeholder": {
                  color: "#777",
                  opacity: 1,
                },
              }}
            />

            <div className="sm:col-span-2">
              <TextField
                fullWidth
                size="small"
                placeholder="آدرس دقیق ملک"
                sx={{
                  "& .MuiOutlinedInput-root": {
                    height: "42px",
                    borderRadius: "6px",
                  },
                  "& input": {
                    textAlign: "right",
                  },
                  "& input::placeholder": {
                    color: "#777",
                    opacity: 1,
                  },
                }}
              />
            </div>
          </div>

          <div className="mt-8">
            <Button
              fullWidth
              variant="contained"
              sx={{
                height: "42px",
                borderRadius: "6px",
                backgroundColor: "#4f46e5",
                fontSize: "13px",
                fontWeight: 700,
                boxShadow: "none",
                "&:hover": {
                  backgroundColor: "#4338ca",
                  boxShadow: "none",
                },
              }}
            >
              مرحله بعد
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Page;