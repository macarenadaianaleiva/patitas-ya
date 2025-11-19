import React from "react";
import styles from "./PetCard.module.css";
import { useAuth } from "../../context/AuthContext";

type Props = {
  id: number;
  name: string;
  type: string;
  description: string;
  adopted: boolean;
  image_url?: string;
  onAdopt?: () => void;
  onRequest?: () => void;
  onDelete?: () => void;
};

export default function PetCard({
  id,
  name,
  type,
  description,
  adopted,
  image_url,
  onAdopt,
  onRequest,
  onDelete,
}: Props) {
  const { user } = useAuth();

  return (
    <div className={styles.card}>
      {image_url && (
        <img src={image_url} className={styles.img} alt={`Foto de ${name}`} />
      )}

      <h3>{name}</h3>
      <p className={styles.type}>{type}</p>
      <p className={styles.desc}>{description}</p>

      <p className={adopted ? styles.adopted : styles.available}>
        {adopted ? "Adoptada" : "Disponible"}
      </p>

      {/* BOTÓN PARA USUARIO COMÚN */}
      {user?.role === "user" && !adopted && (
        <button className={styles.adoptBtn} onClick={onRequest}>
          Quiero adoptar
        </button>
      )}

      {/* ADMIN: MARCAR ADOPTADA */}
      {user?.role === "admin" && !adopted && (
        <button className={styles.btn} onClick={onAdopt}>
          Marcar como adoptada
        </button>
      )}

      {/* ADMIN: ELIMINAR */}
      {user?.role === "admin" && (
        <button className={styles.deleteBtn} onClick={onDelete}>
          Eliminar
        </button>
      )}
    </div>
  );
}
