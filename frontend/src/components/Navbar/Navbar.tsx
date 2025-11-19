import styles from "./Navbar.module.css";
import { Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className={styles.nav}>
      <h2 className={styles.logo}>PatitasYa 🐾</h2>

      <div className={styles.links}>
        {user && <span className={styles.user}>Hola, {user.name}</span>}

        {/* Mascotas */}
        <Link to="/">
          <button className={styles.btn}>Mascotas</button>
        </Link>

        {/* Publicar (solo usuario logueado) */}
        {user && (
          <Link to="/new-pet">
            <button className={styles.btn}>Publicar</button>
          </Link>
        )}

        {/* ADMIN: Solicitudes */}
        {user?.role === "admin" && (
          <Link to="/admin/requests">
            <button className={styles.btn}>Solicitudes</button>
          </Link>
        )}

        {/* Logout */}
        {user && (
          <button onClick={logout} className={styles.logout}>
            Salir
          </button>
        )}
      </div>
    </nav>
  );
}
