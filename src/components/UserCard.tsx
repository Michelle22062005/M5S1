// src/components/UserCard.tsx
import { User } from '../interfaces/User';

interface UserCardProps {
    user:User;
}

export default function UserCard({ user }: UserCardProps) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "10px",
        padding: "15px",
        backgroundColor: "#fff",
        boxShadow: "0 4px 10px rgba(0, 0, 0, 0.3)",
        margin: "10px"
      }}
    >
      <h3>{user.fullName}</h3>
      <p>Email: {user.email}</p>
      <p>Rol: {user.role}</p>
      <p>Estado: {user.isActive ? "Activo" : "Inactivo"}</p>

      <p>
        Dirección: {user.address.street}, {user.address.city}
      </p>

    </div>
  );
}