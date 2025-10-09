import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import App from "../App";
import WelcomeDesktop from "../pages/welcome-desktop";
import WelcomeMobile from "../pages/welcome-mobile";
import Biometric from "../pages/biometric";
import Congratulations from "../pages/congratulations";

export default function AppRouter() {
  const isMobileDevice = () => /Mobi|Android/i.test(navigator.userAgent);

  return (
    <Router>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={isMobileDevice() ? <WelcomeMobile /> : <WelcomeDesktop />}
          />
          <Route path="/biometric" element={<Biometric />} />
          <Route path="/congratulations" element={<Congratulations />} />
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
