import { Routes, Route } from "react-router-dom";
import LoginPage from "@/pages/auth/LoginPage";
import EmmployeesPag from "@/pages/employees/EmployeesPage";

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/employees" element={<EmmployeesPag />} />
    </Routes>
  );
}

export default App;
