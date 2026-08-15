import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import CardMedia from "@mui/material/CardMedia";
import Typography from "@mui/material/Typography";
import CardActionArea from "@mui/material/CardActionArea";
import Box from "@mui/material/Box";

const properties = [
  {
    title: "آپارتمان",
    count: "1,245",
    img: "/luke-van-zyl-koH7IVuwRLw-unsplash.jpg",
  },
  {
    title: "زمین ویلایی",
    count: "830",
    img: "/sieuwert-otterloo-aren8nutd1Q-unsplash.jpg",
  },
  {
    title: "پیش فروش",
    count: "412",
    img: "/frames-for-your-heart-mR1CIDduGLc-unsplash.jpg",
  },
  {
    title: "اداری",
    count: "991",
    img: "/doug-bagg-4lzoPhfCFf8-unsplash.jpg",
  },
  {
    title: "ویلایی",
    count: "560",
    img: "/ronnie-george-z11gbBo13ro-unsplash.jpg",
  },
];

export default function ActionAreaCard() {
  return (
    <Box
      sx={{
        display: "flex",
        flexWrap: "wrap",
        gap: 2,
        justifyContent: "center",
      }}
    >
      {properties.map((prop, index) => (
        <Box key={index} sx={{ flex: "1 1 0", minWidth: 180 }}>
          <Card sx={{ height: "100%" }}>
            <CardActionArea>
              <CardMedia
                component="img"
                height="140"
                image={prop.img}
                alt={prop.title}
              />
              <CardContent sx={{ textAlign: "center" }}>
                <Typography gutterBottom variant="h6" component="div">
                  {prop.title}
                </Typography>
                <Typography variant="body2" sx={{ color: "text.secondary" }}>
                  {prop.count} آگهی
                </Typography>
              </CardContent>
            </CardActionArea>
          </Card>
        </Box>
      ))}
    </Box>
  );
}