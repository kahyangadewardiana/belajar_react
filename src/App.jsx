import { Routes, Route } from "react-router-dom";
import HomePage from "./pages/Homepage";
import DetailPage from "./pages/DetailPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/character/:id" element={<DetailPage />} />
    </Routes>
  );
}

export default App;