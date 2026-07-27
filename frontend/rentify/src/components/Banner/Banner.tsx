import { Box, Button, Container, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";

const HERO_IMAGE =
  "https://images.unsplash.com/photo-1697462248006-662f35b913ef?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";

const Banner: React.FC = () => {
  return (
    <Box
      component="section"
      aria-labelledby="rentify-hero-title"
      sx={{
        display: "grid",
        placeItems: "center",
        minHeight: {
          xs: "clamp(420px, 72svh, 560px)",
          sm: "clamp(480px, 68svh, 620px)",
          md: "clamp(520px, 62svh, 680px)",
        },
        py: { xs: 7, sm: 9, md: 11 },
        backgroundImage: `linear-gradient(110deg, rgba(15, 35, 46, 0.78), rgba(15, 35, 46, 0.48)), url(${HERO_IMAGE})`,
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        color: "common.white",
        textAlign: "center",
      }}
    >
      <Container maxWidth="md">
        <Stack
          alignItems="center"
          spacing={{ xs: 2.5, sm: 3 }}
          sx={{ mx: "auto" }}
        >
          <Typography
            id="rentify-hero-title"
            variant="h1"
            component="h1"
            sx={{
              maxWidth: "18ch",
              fontWeight: 700,
              textShadow: "0 3px 18px rgba(0, 0, 0, 0.35)",
            }}
          >
            Bienvenido a Rentify
          </Typography>

          <Typography
            variant="subtitle1"
            component="p"
            sx={{
              maxWidth: 640,
              color: "rgba(255, 255, 255, 0.94)",
              textShadow: "0 2px 12px rgba(0, 0, 0, 0.4)",
            }}
          >
            Encuentra la casa o apartamento perfecto para ti.
          </Typography>

          <Button
            variant="contained"
            color="primary"
            size="large"
            component={RouterLink}
            to="/explore"
            sx={{
              width: { xs: "100%", sm: "auto" },
              maxWidth: { xs: 320, sm: "none" },
              minHeight: 48,
              mt: { xs: 1, sm: 1.5 },
              px: { xs: 3, sm: 4 },
              fontWeight: 600,
            }}
          >
            Explorar propiedades
          </Button>
        </Stack>
      </Container>
    </Box>
  );
};

export default Banner;
