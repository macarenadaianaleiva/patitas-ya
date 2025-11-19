import React, { useEffect, useState } from "react";
import styles from "./Pets.module.css";
import PetCard from "../../components/PetCard/PetCard";
import Navbar from "../../components/Navbar/Navbar";
import api from "../../api/client";
import { useAuth } from "../../context/AuthContext";

export default function Pets() {
  const { user, token } = useAuth();
  const [pets, setPets] = useState([]);

  // ==========================
  // Cargar mascotas
  // ==========================
  const loadPets = async () => {
    try {
      const res = await api.get("/pets");
      setPets(res.data);
    } catch (err) {
      console.error("Error cargando mascotas", err);
    }
  };

  useEffect(() => {
    loadPets();
  }, []);

  // ==========================
  // Usuario común: solicitud
  // ==========================
  const requestAdoption = async (id: number) => {
    try {
      await api.post(`/pets/${id}/request`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      alert("Solicitud enviada 🐾");
    } catch (err) {
      console.error(err);
      alert("Error enviando solicitud");
    }
  };

  // ==========================
  // Admin: marcar adoptada
  // ==========================
  const markAdopted = async (id: number) => {
    try {
      await api.put(`/pets/${id}/adopt`, {}, {
        headers: { Authorization: `Bearer ${token}` }
      });
      loadPets();
    } catch (err) {
      alert("Error al marcar como adoptada");
    }
  };

  // ==========================
  // Admin: eliminar mascota
  // ==========================
  const deletePet = async (id: number) => {
    if (!confirm("¿Eliminar esta mascota?")) return;

    try {
      await api.delete(`/pets/${id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      loadPets();
    } catch (err) {
      alert("Error eliminando mascota");
    }
  };

  // ==========================
  // Render
  // ==========================
  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <h2>🐾 Mascotas disponibles</h2>

        <div className={styles.grid}>
          {pets.map((pet: any) => (
            <PetCard
              key={pet.id}
              id={pet.id}
              name={pet.name}
              type={pet.type}
              description={pet.description}
              adopted={pet.adopted}
              image_url={pet.image_url}

              // 🔹 Botón usuario normal
              onRequest={() => requestAdoption(pet.id)}

              // 🔹 Botón admin
              onAdopt={() => markAdopted(pet.id)}

              // 🔹 Botón admin
              onDelete={() => deletePet(pet.id)}
            />
          ))}
        </div>
      </div>
    </>
  );
}
