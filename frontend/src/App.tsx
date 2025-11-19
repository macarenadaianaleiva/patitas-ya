import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./components/ProtectedRoute";

import Pets from "./pages/Pets/Pets";
import Login from "./pages/Login/Login";
import Register from "./pages/Register/Register";
import NewPet from "./pages/NewPet/NewPet";
import AdminRequests from "./pages/AdminRequests/AdminRequests";

export default function App() {
  return (
    <Routes>
      {/* Usuarios logueados puede ver mascotas */}
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <Pets />
          </ProtectedRoute>
        }
      />

      {/* Página publicar mascota */}
      <Route
        path="/new-pet"
        element={
          <ProtectedRoute>
            <NewPet />
          </ProtectedRoute>
        }
      />

      {/* Página del ADMIN */}
      <Route
        path="/admin/requests"
        element={
          <ProtectedRoute adminOnly>
            <AdminRequests />
          </ProtectedRoute>
        }
      />

      {/* Rutas públicas */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
    </Routes>
  );
}
