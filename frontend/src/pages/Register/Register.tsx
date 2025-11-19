import React, { useState } from "react";
import styles from "./Register.module.css";
import api from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function Register() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/register", {
        name,
        email,
        password,
      });

      // Loguea automáticamente al usuario al registrarse
      login(res.data.user, res.data.token);
      navigate("/");
    } catch (err: any) {
      setError("No se pudo registrar. Verificá los datos.");
    }
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <h2>Crear Cuenta 🐾</h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <input
            placeholder="Nombre completo"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            placeholder="Correo electrónico"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Contraseña"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {error && <p className={styles.error}>{error}</p>}

          <button type="submit">Registrarse</button>
        </form>

        <p className={styles.switch}>
          ¿Ya tenés cuenta?{" "}
          <Link to="/login" className={styles.link}>
            Ingresar
          </Link>
        </p>
      </div>
    </div>
  );
}
