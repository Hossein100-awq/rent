import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  direction: "rtl",

  typography: {
    fontFamily: "Vazirmatn, Arial, sans-serif",
  },

  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          fontFamily: "Vazirmatn, Arial, sans-serif",
        },
      },
    },

    MuiInputBase: {
      styleOverrides: {
        root: {
          fontFamily: "Vazirmatn, Arial, sans-serif",
        },
      },
    },

    MuiInputLabel: {
      styleOverrides: {
        root: {
          fontFamily: "Vazirmatn, Arial, sans-serif",
        },
      },
    },

    MuiTypography: {
      styleOverrides: {
        root: {
          fontFamily: "Vazirmatn, Arial, sans-serif",
        },
      },
    },

    MuiMenuItem: {
      styleOverrides: {
        root: {
          fontFamily: "Vazirmatn, Arial, sans-serif",
        },
      },
    },

    MuiFormLabel: {
      styleOverrides: {
        root: {
          fontFamily: "Vazirmatn, Arial, sans-serif",
        },
      },
    },

    MuiSelect: {
      styleOverrides: {
        select: {
          fontFamily: "Vazirmatn, Arial, sans-serif",
        },
      },
    },
  },
});

export default theme;