import React, { useState } from "react";
import styles from "./NewPet.module.css";
import api from "../../api/client";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Navbar from "../../components/Navbar/Navbar";

export default function NewPet() {
  const { token } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [type, setType] = useState("perro");
  const [description, setDescription] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      await api.post(
        "/pets",
        { name, type, description, image_url: imageUrl },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      navigate("/");
    } catch {
      setError("Error al publicar mascota");
    }
  };

  return (
    <>
      <Navbar />
      <div className={styles.container}>
        <h2>Publicar una mascota 🐶</h2>

        <form className={styles.form} onSubmit={handleSubmit}>
          <input placeholder="Nombre" value={name} onChange={(e) => setName(e.target.value)} />
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option value="perro">Perro</option>
            <option value="gato">Gato</option>
          </select>
          <textarea placeholder="Descripción" value={description} onChange={(e) => setDescription(e.target.value)} />
          <input placeholder="URL imagen" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} />

          {error && <p className={styles.error}>{error}</p>}

          <button type="submit">Publicar</button>
        </form>
      </div>
    </>
  );
}
