import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { CssBaseline } from "@mui/material";
import { ThemeProvider } from "@mui/material/styles";
import { AuthProvider, AlertProvider } from "./context";
import AlertElement from "./components/Alert/AlertElement";
import Navbar from "./components/Navbar/Navbar";
import {
  LandingPage,
  LoginPage,
  ExplorePage,
  PropertyInfoPage,
  AuthPage,
  ProfilePage,
  RegisterPage,
  RegisterPropertyPage,
  ModifyPropertyPage,
  ResetPasswordPage,
  VerifyEmailPage,
} from "./pages";
import theme from "./theme/theme";

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AuthProvider>
        <AlertProvider>
          <Router>
            <Navbar />
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/auth/verify-email" element={<VerifyEmailPage />} />
              <Route path="/auth/veryfy-email" element={<VerifyEmailPage />} />
              <Route path="/auth/reset-password" element={<ResetPasswordPage />} />
              <Route path="/explore" element={<ExplorePage />} />
              <Route
                path="/property/:propertyId"
                element={<PropertyInfoPage />}
              />
              <Route element={<AuthPage />}>
                <Route path="/profile" element={<ProfilePage />} />
                <Route
                  path="/register-property"
                  element={<RegisterPropertyPage />}
                />
                <Route
                  path="/modify-property/:propertyId"
                  element={<ModifyPropertyPage />}
                />
              </Route>
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
            <AlertElement />
          </Router>
        </AlertProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
