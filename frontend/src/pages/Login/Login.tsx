import React, { useState } from "react";
import styles from "./Login.module.css";
import api from "../../api/client";
import { useAuth } from "../../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", { email, password });
      login(res.data.user, res.data.token);
      navigate("/");
    } catch {
      setError("Credenciales incorrectas");
    }
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.card}>
        <h2>Ingresar</h2>

        <form onSubmit={handleSubmit}>
          <input placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
          <input placeholder="Contraseña" type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

          {error && <p className={styles.error}>{error}</p>}
          <button type="submit">Entrar</button>
        </form>

        <p>
          ¿No tenés cuenta?{" "}
          <Link to="/register" className={styles.link}>Registrate</Link>
        </p>
      </div>
    </div>
  );
}
