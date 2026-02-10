import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Register from "./pages/Register";
import DyslexicDashboard from "./pages/DyslexicDashboard";
import ADHDdashboard from "./pages/ADHDdashboard";
import AutisticDashboard from "./pages/AutisticDashboard";
import TutorDashboard from "./pages/TutorDashboard"
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Before login (common) */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* After login (different interfaces) */}
        <Route path="/dyslexic" element={<DyslexicDashboard />} />
        <Route path="/adhd" element={<ADHDdashboard />} />
        <Route path="/autistic" element={<AutisticDashboard />} />
        <Route path="/tutor-dashboard" element={<TutorDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
