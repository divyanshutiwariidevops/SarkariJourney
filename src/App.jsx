import { Navigate, Route, Routes } from "react-router-dom";
import { awarenessPage, englishPage, mathsPage, reasoningPage } from "./catalog";
import SyllabusPage from "./components/SyllabusPage";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<SyllabusPage key="maths" page={mathsPage} />} />
      <Route path="/english" element={<SyllabusPage key="english" page={englishPage} />} />
      <Route path="/reasoning" element={<SyllabusPage key="reasoning" page={reasoningPage} />} />
      <Route path="/gk" element={<SyllabusPage key="gk" page={awarenessPage} />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
