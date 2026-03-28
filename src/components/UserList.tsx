import { users } from "../data/data";
import UserCard from "./UserCard";

export default function UserList() {
  return (
    <div>
      <h2>Usuarios</h2>

      {users.map((user) => (
        <UserCard key={user.id} user={user} />
      ))}
    </div>
  );
}