import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import App from "../App";
import Welcome from "../pages/welcome";
import Biometric from "../pages/biometric";
import Congratulations from "../pages/congratulations";

export default function AppRouter() {

  return (
    <Router>
      <Routes>
        <Route path="/" element={<App />}>
          <Route index element={<Welcome />} />
          <Route path="/biometric" element={<Biometric />} />
          <Route path="/congratulations" element={<Congratulations />} />
        </Route>
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}
