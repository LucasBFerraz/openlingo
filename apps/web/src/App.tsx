import { Routes, Route, useNavigate } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import LanguageSelection from "./pages/LanguageSelection";
import Exercise from "./pages/Exercise";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/languages" element={<LanguageSelection />} />
      <Route path="/exercise" element={<Exercise />} />
    </Routes>
  );
}

export default App;