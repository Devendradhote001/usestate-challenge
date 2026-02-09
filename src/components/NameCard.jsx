import { useState } from "react";

function NameCard() {
  const [name, setName] = useState("Devendra");
  console.log("NameCard Render");

  return (
    <div className="bg-white p-6 rounded-xl shadow">
      <h2 className="text-xl font-bold mb-4">Name Card</h2>
      <p className="text-2xl mb-4">{name}</p>
      <button
        onClick={() => setName("React Master 🚀")}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        Change Name
      </button>
    </div>
  );
}

export default NameCard;
