import { useState } from "react";

function UserCard() {
  const [user, setUser] = useState({
    name: "Devendra",
    role: "Instructor",
  });

  console.log("UserCard Render");

  const promote = () => {
    setUser({ ...user, role: "Admin" });
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">User Card</h2>
      <p>Name: {user.name}</p>
      <p className="mb-4">Role: {user.role}</p>
      <button
        onClick={promote}
        className="bg-yellow-500 text-white px-4 py-2 rounded"
      >
        Promote to Admin
      </button>
    </div>
  );
}

export default UserCard;
