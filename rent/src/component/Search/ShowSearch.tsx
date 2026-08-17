"use client";

import React, { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import MenuItem from "@mui/material/MenuItem";
import Autocomplete from "@mui/material/Autocomplete";
import InputAdornment from "@mui/material/InputAdornment";
import Tooltip from "@mui/material/Tooltip";
import Divider from "@mui/material/Divider";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import CircularProgress from "@mui/material/CircularProgress";
import SearchIcon from "@mui/icons-material/Search";
import type { SxProps, Theme } from "@mui/material/styles";
import dynamic from "next/dynamic";

const MapComponent = dynamic(
  () => import("react-leaflet").then((mod) => {
    const { MapContainer, TileLayer, CircleMarker, useMapEvents } = mod;

    const LocationMarker = ({ onLocationSelect, setLoading }) => {
      const [position, setPosition] = useState<[number, number] | null>(null);

      useMapEvents({
        async click(e) {
          const { lat, lng } = e.latlng;
          setPosition([lat, lng]);
          setLoading(true);

          try {
            const response = await fetch(
              `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&accept-language=fa`
            );
            const data = await response.json();
            const address = data.display_name || "آدرس نامشخص";
            onLocationSelect(address);
          } catch (error) {
            onLocationSelect("خطا در دریافت آدرس");
          } finally {
            setLoading(false);
          }
        },
      });

      return position === null ? null : (
        <CircleMarker
          center={position}
          radius={10}
          pathOptions={{ color: "#d32f2f", fillColor: "#d32f2f", fillOpacity: 0.8 }}
        />
      );
    };

    return function MapWrapper({ onLocationSelect, setLoading }) {
      return (
        <MapContainer
          center={[35.6892, 51.389]}
          zoom={12}
          style={{ height: "100%", width: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          <LocationMarker onLocationSelect={onLocationSelect} setLoading={setLoading} />
        </MapContainer>
      );
    };
  }),
  { 
    ssr: false,
    loading: () => (
      <div style={{ height: "100%", display: "flex", justifyContent: "center", alignItems: "center", background: "#f3f4f6" }}>
        <CircularProgress />
      </div>
    )
  }
);

const iranCities = [
  "تهران", "مشهد", "اصفهان", "شیراز", "تبریز", "کرج", "اهواز", "قم", "کرمانشاه", "ارومیه",
  "رشت", "زاهدان", "همدان", "کرمان", "یزد", "اردبیل", "بندرعباس", "اراک", "قزوین", "زنجان",
  "سنندج", "خرم‌آباد", "گرگان", "ساری", "بابل", "آمل", "قائم‌شهر", "دزفول", "بروجرد", "نیشابور",
  "سبزوار", "کاشان", "شهرکرد", "بجنورد", "بوشهر", "بیرجند", "ایلام", "یاسوج", "سمنان", "شاهرود",
  "ملایر", "رفسنجان", "بم", "مرودشت", "جهرم", "لاهیجان", "انزلی", "چالوس", "نوشهر", "کیش", "قشم",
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
    "& fieldset": { borderColor: "#e5e7eb" },
    "&:hover fieldset": { borderColor: "#d1d5db" },
  },
  "& .MuiOutlinedInput-input": { color: "#1f2937" },
  "& .MuiOutlinedInput-input::placeholder": { color: "#9ca3af", opacity: "1 !important" },
};

const menuProps = {
  anchorOrigin: { vertical: "bottom" as const, horizontal: "right" as const },
  transformOrigin: { vertical: "top" as const, horizontal: "right" as const },
  slotProps: {
    paper: { sx: { maxHeight: 300, mt: 0.5, borderRadius: "8px" } },
    listbox: {
      sx: {
        py: 0.5, direction: "rtl", textAlign: "right",
        "& .MuiMenuItem-root": { fontSize: 14, textAlign: "right", justifyContent: "flex-start" },
      },
    },
  },
} as const;

const ShowSearch = () => {
  const [searchParams, setSearchParams] = useState<SearchParams>({
    dealType: "", propertyType: "", city: "", query: "",
  });

  const [isMapOpen, setIsMapOpen] = useState(false);
  const [mapAddress, setMapAddress] = useState("");
  const [mapLoading, setMapLoading] = useState(false);

  useEffect(() => {
    const linkId = "leaflet-css";
    if (!document.getElementById(linkId)) {
      const link = document.createElement("link");
      link.id = linkId;
      link.rel = "stylesheet";
      link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
      link.integrity = "sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
      link.crossOrigin = "";
      document.head.appendChild(link);
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setSearchParams((prev) => ({ ...prev, [name]: value }));
  };

  const handleSearch = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log("داده‌های جستجو:", searchParams);
  };

  const handleMapSelect = (address: string) => {
    setMapAddress(address);
  };

  const confirmMapSelection = () => {
    setSearchParams((prev) => ({ ...prev, query: mapAddress }));
    setIsMapOpen(false);
    setMapAddress("");
  };

  return (
    <div dir="rtl" className="relative flex flex-col justify-center items-center w-full min-h-[400px] py-12 px-4" style={{ backgroundImage: "url('/e4703221-cf1d-47b9-84b7-bf54dc76f89f.png')", backgroundSize: "cover", backgroundPosition: "center", backgroundRepeat: "no-repeat", borderRadius: "8px" }}>
      <div className="absolute inset-0" />
      <div className="relative z-10 w-full flex flex-col items-center">
        
        <div className="text-center mb-8">
          <h1 className="text-3xl md:text-4xl font-bold mb-3 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">خانه مناسب خود را پیدا کنید</h1>
          <h6 className="text-sm md:text-lg font-medium text-white drop-shadow-[0_2px_8px_rgba(0,0,0,1)]">بیش از ۱۲۰۰۰ ملک برای خرید، فروش و اجاره در سراسر کشور</h6>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-4 md:p-6 w-full max-w-5xl mx-auto border border-gray-100">
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row md:items-end justify-center gap-4">
            
            <div className="flex-1 w-full">
              <label className="block text-xs font-semibold text-gray-500 mb-1 text-right">نوع معامله</label>
              <TextField select fullWidth size="small" name="dealType" value={searchParams.dealType} onChange={handleChange} slotProps={{ select: { MenuProps: menuProps, displayEmpty: true, renderValue: (value) => { if (!value) return <span style={{ color: "#9ca3af", textAlign: "right", display: "block" }}>خرید و اجاره</span>; const labels: Record<string, string> = { buy: "خرید", rent: "اجاره" }; return <span style={{ color: "#1f2937", textAlign: "right", display: "block" }}>{labels[value]}</span>; }, }, }} sx={fieldSx}>
                <MenuItem value="buy">خرید</MenuItem>
                <MenuItem value="rent">اجاره</MenuItem>
              </TextField>
            </div>

            <Divider orientation="vertical" flexItem className="hidden md:block" sx={{ alignSelf: "center", height: 40 }} />

            <div className="flex-1 w-full">
              <label className="block text-xs font-semibold text-gray-500 mb-1 text-right">نوع ملک</label>
              <TextField select fullWidth size="small" name="propertyType" value={searchParams.propertyType} onChange={handleChange} slotProps={{ select: { MenuProps: menuProps, displayEmpty: true, renderValue: (value) => { if (!value) return <span style={{ color: "#9ca3af", textAlign: "right", display: "block" }}>همه موارد</span>; const options: Record<string, string> = { apartment: "آپارتمان", villa: "خانه ویلایی", land: "زمین", commercial: "تجاری/مغازه" }; return <span style={{ color: "#1f2937", textAlign: "right", display: "block" }}>{options[value]}</span>; }, }, }} sx={fieldSx}>
                <MenuItem value="apartment">آپارتمان</MenuItem>
                <MenuItem value="villa">خانه ویلایی</MenuItem>
                <MenuItem value="land">زمین</MenuItem>
                <MenuItem value="commercial">تجاری/مغازه</MenuItem>
              </TextField>
            </div>

            <Divider orientation="vertical" flexItem className="hidden md:block" sx={{ alignSelf: "center", height: 40 }} />

            <div className="flex-1 w-full">
              <label className="block text-xs font-semibold text-gray-500 mb-1 text-right">شهر</label>
              <Autocomplete options={iranCities} value={searchParams.city || null} onChange={(_, value) => { setSearchParams((prev) => ({ ...prev, city: value || "" })); }} noOptionsText="شهری یافت نشد" slotProps={{ popper: { placement: "bottom-start", modifiers: [{ name: "flip", enabled: false }] }, paper: { sx: { fontSize: 14, borderRadius: "8px" } }, listbox: { sx: { direction: "rtl", maxHeight: 240, fontSize: 14, py: 0.5, "& .MuiAutocomplete-option": { justifyContent: "flex-start" } } }, }} renderInput={(params) => <TextField {...params} size="small" placeholder="انتخاب شهر" sx={fieldSx} />} />
            </div>

            <Divider orientation="vertical" flexItem className="hidden md:block" sx={{ alignSelf: "center", height: 40 }} />

            <Tooltip arrow placement="bottom" title="انتخاب از روی نقشه">
              <div className="flex-[2] w-full cursor-pointer">
                <label className="block text-xs font-semibold text-gray-500 mb-1 text-right">
                  جستجوی عنوان یا محله
                </label>
                <TextField
                  fullWidth
                  size="small"
                  name="query"
                  value={searchParams.query}
                  onChange={handleChange}
                  onClick={() => setIsMapOpen(true)}
                  placeholder="مثلا: سعادت آباد، پارکینگ، حیاط دار..."
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">
                          <SearchIcon sx={{ fontSize: 20, color: "#9ca3af" }} />
                        </InputAdornment>
                      ),
                    },
                  }}
                  sx={fieldSx}
                />
              </div>
            </Tooltip>

            <Button variant="contained" size="large" type="submit" endIcon={<SearchIcon />} disableElevation sx={{ paddingY: 1, paddingX: 3, fontFamily: "inherit", fontWeight: 700, whiteSpace: "nowrap", gap: "4px", "& .MuiButton-endIcon": { marginInlineStart: 0, marginInlineEnd: 0 } }}>
              جستجو
            </Button>
          </form>
        </div>
      </div>

      <Dialog 
        open={isMapOpen} 
        onClose={() => setIsMapOpen(false)} 
        fullWidth 
        maxWidth="md"
        sx={{ 
          height: "80vh", 
          display: "flex", 
          flexDirection: "column", 
          direction: "rtl",
          "& .MuiDialog-container": {
            height: "80vh"
          },
          "& .MuiPaper-root": {
            height: "100%",
            display: "flex",
            flexDirection: "column"
          }
        }}
      >
        <DialogTitle sx={{ fontWeight: 700, pb: 1 }}>انتخاب موقعیت ملک از روی نقشه</DialogTitle>
        
        <DialogContent sx={{ p: 0, flexGrow: 1, position: "relative" }}>
          {mapLoading && (
            <div style={{ position: "absolute", top: 10, right: 10, zIndex: 1000, background: "white", padding: "8px 16px", borderRadius: "8px", boxShadow: "0 2px 6px rgba(0,0,0,0.2)", display: "flex", alignItems: "center", gap: 8 }}>
              <CircularProgress size={20} /> <span style={{ fontSize: 14 }}>در حال یافتن آدرس...</span>
            </div>
          )}
          
          <MapComponent onLocationSelect={handleMapSelect} setLoading={setMapLoading} />
        </DialogContent>

        <DialogActions sx={{ px: 3, py: 2, justifyContent: "space-between", flexDirection: { xs: "column", sm: "row" }, gap: 2 }}>
          <div style={{ flex: 1, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: "#555", fontSize: 14 }}>
            {mapAddress ? `آدرس: ${mapAddress}` : "روی نقشه کلیک کنید تا آدرس نمایش داده شود"}
          </div>
          <div style={{ display: "flex", gap: "8px" }}>
            <Button onClick={() => setIsMapOpen(false)} color="inherit">انصراف</Button>
            <Button onClick={confirmMapSelection} variant="contained" disabled={!mapAddress}>تایید و انتخاب</Button>
          </div>
        </DialogActions>
      </Dialog>
    </div>
  );
};

export default ShowSearch;