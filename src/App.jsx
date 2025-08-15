import { Routes, Route } from "react-router-dom";
import SiteLayout from "./components/layout/SiteLayout";
import Home from "./pages/Home";
import Perfil from "./pages/Perfil";
import Servicios from "./pages/Servicios";
import Cursos from "./pages/Cursos";
import Agenda from "./pages/Agenda";
import Login from "./pages/Login";
import Register from "./pages/Register";
import CourseDashboard from "./pages/CourseDashboard";
import Protected from "./components/Protected";
import { AuthProvider } from "./context/AuthContext";

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/perfil" element={<Perfil />} />
          <Route path="/servicios" element={<Servicios />} />
          <Route path="/cursos" element={<Cursos />} />
          <Route path="/agenda" element={<Agenda />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Register />} />
          <Route
            path="/dashboard-cursos"
            element={
              <Protected>
                <CourseDashboard />
              </Protected>
            }
          />
          <Route path="*" element={<Home />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}
