import React, { useEffect, useState } from "react";
import api from "../../api/client";
import Navbar from "../../components/Navbar/Navbar";
import styles from "./AdminRequests.module.css";
import { useAuth } from "../../context/AuthContext";

export default function AdminRequests() {
  const { user, token } = useAuth();
  const [requests, setRequests] = useState([]);

  // Redirigir si no sos admin
  if (user?.role !== "admin") {
    return <p>No autorizado ❌</p>;
  }

  const loadRequests = async () => {
    try {
      const res = await api.get("/pets/admin/requests", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setRequests(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    loadRequests();
  }, []);

  const approve = async (id: number) => {
    try {
      await api.put(`/pets/admin/requests/${id}/approve`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      loadRequests();
    } catch (err) {
      alert("Error aprobando solicitud");
    }
  };

  const reject = async (id: number) => {
    try {
      await api.put(`/pets/admin/requests/${id}/reject`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      loadRequests();
    } catch (err) {
      alert("Error rechazando solicitud");
    }
  };

  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <h2>📩 Solicitudes de adopción</h2>

        {requests.length === 0 && (
          <p className={styles.empty}>No hay solicitudes pendientes</p>
        )}

        <div className={styles.list}>
          {requests.map((req: any) => (
            <div key={req.id} className={styles.card}>
              <p><strong>Mascota:</strong> {req.pet_name}</p>
              <p><strong>Usuario:</strong> {req.user_name}</p>
              <p><strong>Email:</strong> {req.user_email}</p>
              <p><strong>Estado:</strong> {req.status}</p>

              {req.status === "pending" && (
                <div className={styles.actions}>
                  <button className={styles.accept} onClick={() => approve(req.id)}>
                    Aprobar
                  </button>
                  <button className={styles.reject} onClick={() => reject(req.id)}>
                    Rechazar
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
