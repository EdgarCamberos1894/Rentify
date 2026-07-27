import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  colorSchemes: {
    light: {
      palette: {
        primary: {
          main: "#40becb",
        },
        secondary: {
          main: "#254353",
        },
        background: {
          paper: "#fff",
          default: "#f7f7f7",
        },
        text: {
          primary: "#254353",
          secondary: "#4a4a4a",
        },
        success: {
          main: "#28a745",
        },
        warning: {
          main: "#ffc107",
        },
        error: {
          main: "#dc3545",
        },
      },
    },
  },
  typography: {
    fontFamily: '"Montserrat", Arial, sans-serif',
    h1: {
      fontSize: "clamp(2.5rem, calc(1.75rem + 3vw), 4rem)",
      lineHeight: 1.1,
      fontWeight: 700,
    },
    h2: {
      fontSize: "clamp(2rem, calc(1.5rem + 2.5vw), 3.5rem)",
      lineHeight: 1.15,
      fontWeight: 700,
    },
    h3: {
      fontSize: "clamp(1.75rem, calc(1.35rem + 2vw), 3rem)",
      lineHeight: 1.2,
      fontWeight: 700,
    },
    h4: {
      fontSize: "clamp(1.5rem, calc(1.2rem + 1.5vw), 2.125rem)",
      lineHeight: 1.25,
      fontWeight: 600,
    },
    subtitle1: {
      fontSize: "clamp(1.125rem, calc(1rem + 0.75vw), 1.5rem)",
      lineHeight: 1.45,
    },
    body1: {
      fontSize: "clamp(1rem, calc(0.95rem + 0.25vw), 1.125rem)",
      lineHeight: 1.6,
    },
    body2: {
      fontSize: "clamp(0.875rem, calc(0.83rem + 0.2vw), 1rem)",
      lineHeight: 1.5,
    },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          minWidth: "320px",
        },
        "#root": {
          minHeight: "100vh",
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          fontSize: "clamp(0.875rem, calc(0.83rem + 0.2vw), 1.125rem)",
          lineHeight: 1.45,
          borderRadius: "20px",
          padding: "8px 16px",
          textTransform: "initial",
        },
      },
    },
    MuiLink: {
      styleOverrides: {
        root: {
          fontSize: "clamp(0.875rem, calc(0.83rem + 0.2vw), 1rem)",
          lineHeight: 1.5,
        },
      },
    },
  },
});

export default theme;
