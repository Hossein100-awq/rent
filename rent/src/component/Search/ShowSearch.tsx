"use client";

import React, { useState } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Autocomplete from "@mui/material/Autocomplete";
import InputAdornment from "@mui/material/InputAdornment";
import Tooltip from "@mui/material/Tooltip";
import Divider from "@mui/material/Divider";
import SearchIcon from "@mui/icons-material/Search";
import HelpOutlineIcon from "@mui/icons-material/HelpOutlineOutlined";
import type { SxProps, Theme } from "@mui/material/styles";

const iranCities = [
  "تهران",
  "مشهد",
  "اصفهان",
  "شیراز",
  "تبریز",
  "کرج",
  "اهواز",
  "قم",
  "کرمانشاه",
  "ارومیه",
  "رشت",
  "زاهدان",
  "همدان",
  "کرمان",
  "یزد",
  "اردبیل",
  "بندرعباس",
  "اراک",
  "قزوین",
  "زنجان",
  "سنندج",
  "خرم‌آباد",
  "گرگان",
  "ساری",
  "بابل",
  "آمل",
  "قائم‌شهر",
  "دزفول",
  "بروجرد",
  "نیشابور",
  "سبزوار",
  "کاشان",
  "شهرکرد",
  "بجنورد",
  "بوشهر",
  "بیرجند",
  "ایلام",
  "یاسوج",
  "سمنان",
  "شاهرود",
  "ملایر",
  "رفسنجان",
  "بم",
  "مرودشت",
  "جهرم",
  "لاهیجان",
  "انزلی",
  "چالوس",
  "نوشهر",
  "کیش",
  "قشم",
];

interface SearchParams {
  dealType: string;
  propertyType: string;
  city: string;
  query: string;
}

const fieldSx: SxProps<Theme> = {
  "& .MuiOutlinedInput-root": {
    bgcolor: "#f9fafb",
    borderRadius: "8px",
    fontFamily: "inherit",
    fontSize: 14,
    "& fieldset": {
      borderColor: "#e5e7eb",
    },
    "&:hover fieldset": {
      borderColor: "#d1d5db",
    },
  },
  "& .MuiOutlinedInput-input": {
    color: "#1f2937",
  },
  "& .MuiOutlinedInput-input::placeholder": {
    color: "#9ca3af",
    opacity: "1 !important",
  },
};

const menuProps = {
  anchorOrigin: {
    vertical: "bottom",
    horizontal: "right",
  },
  transformOrigin: {
    vertical: "top",
    horizontal: "right",
  },
  slotProps: {
    paper: {
      sx: {
        maxHeight: 300,
        mt: 0.5,
        borderRadius: "8px",
      },
    },
    listbox: {
      sx: {
        py: 0.5,
        direction: "rtl",
        textAlign: "right",
        "& .MuiMenuItem-root": {
          fontSize: 14,
          textAlign: "right",
          justifyContent: "flex-start",
        },
      },
    },
  },
} as const;

const ShowSearch = () => {
  const [searchParams, setSearchParams] = useState<SearchParams>({
    dealType: "",
    propertyType: "",
    city: "",
    query: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setSearchParams((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("داده‌های جستجو:", searchParams);
  };

  return (
    <div
      dir="rtl"
      className="relative flex flex-col justify-center items-center w-full min-h-[400px] py-12 px-4"
      style={{
        backgroundImage:
          "url('/e4703221-cf1d-47b9-84b7-bf54dc76f89f.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        borderRadius: "8px",
      }}
    >
      <div className="absolute inset-0" />

      <div className="relative z-10 w-full flex flex-col items-center">
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-3 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
            خانه مناسب خود را پیدا کنید
          </h1>

          <h6 className="text-sm md:text-lg font-medium text-white drop-shadow-[0_2px_8px_rgba(0,0,0,1)]">
            بیش از ۱۲۰۰۰ ملک برای خرید، فروش و اجاره در سراسر کشور
          </h6>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 w-full max-w-5xl mx-auto border border-gray-100">
          <form
            onSubmit={handleSearch}
            className="flex flex-col md:flex-row md:items-end justify-center gap-4"
          >
            <div className="flex-1 w-full">
              <label className="block text-xs font-semibold text-gray-500 mb-1 text-right">
                نوع معامله
              </label>

              <TextField
                select
                fullWidth
                size="small"
                name="dealType"
                value={searchParams.dealType}
                onChange={handleChange}
                slotProps={{
                  select: {
                    MenuProps: menuProps,
                    displayEmpty: true,
                    renderValue: (value) => {
                      if (!value) {
                        return (
                          <span
                            style={{
                              color: "#9ca3af",
                              textAlign: "right",
                              display: "block",
                            }}
                          >
                            خرید و اجاره
                          </span>
                        );
                      }

                      const labels: Record<string, string> = {
                        buy: "خرید",
                        rent: "اجاره",
                      };

                      return (
                        <span
                          style={{
                            color: "#1f2937",
                            textAlign: "right",
                            display: "block",
                          }}
                        >
                          {labels[value]}
                        </span>
                      );
                    },
                  },
                }}
                sx={fieldSx}
              >
                <MenuItem value="buy">خرید</MenuItem>
                <MenuItem value="rent">اجاره</MenuItem>
              </TextField>
            </div>

            <Divider
              orientation="vertical"
              flexItem
              className="hidden md:block"
              sx={{
                alignSelf: "center",
                height: 40,
              }}
            />

            <div className="flex-1 w-full">
              <label className="block text-xs font-semibold text-gray-500 mb-1 text-right">
                نوع ملک
              </label>

              <TextField
                select
                fullWidth
                size="small"
                name="propertyType"
                value={searchParams.propertyType}
                onChange={handleChange}
                slotProps={{
                  select: {
                    MenuProps: menuProps,
                    displayEmpty: true,
                    renderValue: (value) => {
                      if (!value) {
                        return (
                          <span
                            style={{
                              color: "#9ca3af",
                              textAlign: "right",
                              display: "block",
                            }}
                          >
                            همه موارد
                          </span>
                        );
                      }

                      const options: Record<string, string> = {
                        apartment: "آپارتمان",
                        villa: "خانه ویلایی",
                        land: "زمین",
                        commercial: "تجاری/مغازه",
                      };

                      return (
                        <span
                          style={{
                            color: "#1f2937",
                            textAlign: "right",
                            display: "block",
                          }}
                        >
                          {options[value]}
                        </span>
                      );
                    },
                  },
                }}
                sx={fieldSx}
              >
                <MenuItem value="apartment">آپارتمان</MenuItem>
                <MenuItem value="villa">خانه ویلایی</MenuItem>
                <MenuItem value="land">زمین</MenuItem>
                <MenuItem value="commercial">تجاری/مغازه</MenuItem>
              </TextField>
            </div>

            <Divider
              orientation="vertical"
              flexItem
              className="hidden md:block"
              sx={{
                alignSelf: "center",
                height: 40,
              }}
            />

            <div className="flex-1 w-full">
              <label className="block text-xs font-semibold text-gray-500 mb-1 text-right">
                شهر
              </label>

              <Autocomplete
                options={iranCities}
                value={searchParams.city || null}
                onChange={(_, value) => {
                  setSearchParams((prev) => ({
                    ...prev,
                    city: value || "",
                  }));
                }}
                noOptionsText="شهری یافت نشد"
                slotProps={{
                  popper: {
                    placement: "bottom-start",
                    modifiers: [
                      {
                        name: "flip",
                        enabled: false,
                      },
                    ],
                  },
                  paper: {
                    sx: {
                      fontSize: 14,
                      borderRadius: "8px",
                    },
                  },
                  listbox: {
                    sx: {
                      direction: "rtl",
                      maxHeight: 240,
                      fontSize: 14,
                      py: 0.5,
                      "& .MuiAutocomplete-option": {
                        justifyContent: "flex-start",
                      },
                    },
                  },
                }}
                renderInput={(params) => (
                  <TextField
                    {...params}
                    size="small"
                    placeholder="انتخاب شهر"
                    sx={fieldSx}
                  />
                )}
              />
            </div>

            <Divider
              orientation="vertical"
              flexItem
              className="hidden md:block"
              sx={{
                alignSelf: "center",
                height: 40,
              }}
            />

            <div className="flex-[2] w-full">
              <label className="flex items-center gap-1 text-xs font-semibold text-gray-500 mb-1">
                <span>جستجوی عنوان یا محله</span>

                <Tooltip
                  arrow
                  placement="top"
                  title="می‌توانید نام محله، خیابان یا ویژگی‌های ملک (مثل: پارکینگ، آسانسور) را بنویسید."
                >
                  <HelpOutlineIcon
                    sx={{
                      fontSize: 16,
                      color: "#9ca3af",
                      cursor: "help",
                    }}
                  />
                </Tooltip>
              </label>

              <TextField
                fullWidth
                size="small"
                name="query"
                value={searchParams.query}
                onChange={handleChange}
                placeholder="مثلا: سعادت آباد، پارکینگ، حیاط دار..."
                slotProps={{
                  input: {
                    startAdornment: (
                      <InputAdornment position="start">
                        <SearchIcon
                          sx={{
                            fontSize: 20,
                            color: "#9ca3af",
                          }}
                        />
                      </InputAdornment>
                    ),
                  },
                }}
                sx={fieldSx}
              />
            </div>

            <Button
              variant="contained"
              size="large"
              type="submit"
              endIcon={<SearchIcon />}
              disableElevation
              sx={{
                paddingY: 1,
                paddingX: 3,
                fontFamily: "inherit",
                fontWeight: 700,
                whiteSpace: "nowrap",
                gap: "4px",
                "& .MuiButton-endIcon": {
                  marginInlineStart: 0,
                  marginInlineEnd: 0,
                },
              }}
            >
              جستجو
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ShowSearch;