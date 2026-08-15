'use client';
import React, { useState } from "react";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import IconButton from "@mui/material/IconButton";

import KingBedOutlinedIcon from "@mui/icons-material/KingBedOutlined";
import BathtubOutlinedIcon from "@mui/icons-material/BathtubOutlined";
import LocalParkingOutlinedIcon from "@mui/icons-material/LocalParkingOutlined";
import SquareFootOutlinedIcon from "@mui/icons-material/SquareFootOutlined";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";

const properties = [
  {
    price: "۵٫۲ میلیارد تومان",
    address: "سعادت‌آباد، خیابان هفتم",
    area: "۱۲۰ متر",
    img: "/luke-van-zyl-koH7IVuwRLw-unsplash.jpg",
    beds: 2,
    baths: 1,
    parking: 1,
  },
  {
    price: "۳٫۸ میلیارد تومان",
    address: "نیاوران، خیابان یاسر",
    area: "۹۰ متر",
    img: "/sieuwert-otterloo-aren8nutd1Q-unsplash.jpg",
    beds: 1,
    baths: 1,
    parking: 0,
  },
  {
    price: "۲٫۱ میلیارد تومان",
    address: "پونک، بلوار غیبی",
    area: "۷۵ متر",
    img: "/frames-for-your-heart-mR1CIDduGLc-unsplash.jpg",
    beds: 1,
    baths: 1,
    parking: 1,
  },
  {
    price: "۶٫۵ میلیارد تومان",
    address: "فرشته، خیابان باهنر",
    area: "۱۸۰ متر",
    img: "/doug-bagg-4lzoPhfCFf8-unsplash.jpg",
    beds: 3,
    baths: 2,
    parking: 2,
  },
  {
    price: "۱٫۹ میلیارد تومان",
    address: "هستم، شهرک غرب",
    area: "۶۵ متر",
    img: "/ronnie-george-z11gbBo13ro-unsplash.jpg",
    beds: 1,
    baths: 1,
    parking: 1,
  },
];

export default function SpecialCard() {
  const [favorites, setFavorites] = useState(properties.map(() => false));

  const toggleFavorite = (index) => {
    setFavorites((prev) => {
      const newFavorites = [...prev];
      newFavorites[index] = !newFavorites[index];
      return newFavorites;
    });
  };

  return (
    <Box
      dir="rtl"
      sx={{
        display: "flex",
        flexWrap: { xs: "wrap", md: "nowrap" }, 
        gap: 2,
        justifyContent: "center",
      }}
    >
      {properties.map((prop, index) => (
        <Box 
          key={index} 
          sx={{ 
            flex: { xs: "1 1 45%", md: "1 1 0" }, 
            minWidth: { xs: 150, md: 0 },
            maxWidth: 300 
          }}
        >
    
          <Card 
            sx={{ 
              height: "100%", 
              borderRadius: "4px", 
              boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
              position: "relative" 
            }}
          >
      
            <IconButton
              onClick={() => toggleFavorite(index)}
              sx={{
                position: "absolute",
                top: 8,
                right: 8,
                zIndex: 1, 
                bgcolor: "rgba(255, 255, 255, 0.7)",
                "&:hover": { bgcolor: "rgba(255, 255, 255, 0.9)" },
                padding: "6px",
              }}
            >
              {favorites[index] ? (
                <FavoriteIcon sx={{ color: "red", fontSize: 20 }} />
              ) : (
                <FavoriteBorderIcon sx={{ color: "#374151", fontSize: 20 }} />
              )}
            </IconButton>

            <CardActionArea>
              <CardMedia
                component="img"
                height="200"
                image={prop.img}
                alt={prop.address}
              />
              <CardContent sx={{ p: 2, direction: "rtl", textAlign: "right" }}>
                <Typography 
                  variant="h6" 
                  component="div" 
                  sx={{ 
                    fontWeight: 700, 
                    color: "#1f2937", 
                    mb: 0.5,
                    textAlign: "right !important",
                    direction: "rtl"
                  }}
                >
                  {prop.price}
                </Typography>
                
                <Typography 
                  variant="body2" 
                  sx={{ 
                    color: "text.secondary", 
                    mb: 2,
                    textAlign: "right !important",
                    direction: "rtl"
                  }}
                >
                  {prop.address} - {prop.area}
                </Typography>

                <Divider sx={{ mb: 1.5 }} />

                <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", color: "#4b5563", direction: "rtl" }}>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, direction: "rtl" }}>
                    <KingBedOutlinedIcon fontSize="small" sx={{ color: "#6b7280" }} />
                    <Typography variant="body2" sx={{ textAlign: "right" }}>{prop.beds} خواب</Typography>
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, direction: "rtl" }}>
                    <BathtubOutlinedIcon fontSize="small" sx={{ color: "#6b7280" }} />
                    <Typography variant="body2" sx={{ textAlign: "right" }}>{prop.baths} حمام</Typography>
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, direction: "rtl" }}>
                    <LocalParkingOutlinedIcon fontSize="small" sx={{ color: "#6b7280" }} />
                    <Typography variant="body2" sx={{ textAlign: "right" }}>{prop.parking} پارکینگ</Typography>
                  </Box>
                  <Box sx={{ display: "flex", alignItems: "center", gap: 0.5, direction: "rtl" }}>
                    <SquareFootOutlinedIcon fontSize="small" sx={{ color: "#6b7280" }} />
                    <Typography variant="body2" sx={{ textAlign: "right" }}>{prop.area}</Typography>
                  </Box>
                </Box>
              </CardContent>
            </CardActionArea>
          </Card>
        </Box>
      ))}
    </Box>
  );
}