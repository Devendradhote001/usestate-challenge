import { useState } from "react";

function VisibilityCard() {
  const [show, setShow] = useState(true);
  console.log("VisibilityCard Render");

  return (
    <div className="bg-white shadow-lg rounded-xl p-6 border border-gray-200">
      <h2 className="text-xl font-bold mb-4 text-gray-800">
        Visibility Card
      </h2>

      <button
        onClick={() => setShow(!show)}
        className={`px-4 py-2 rounded text-white font-semibold transition ${
          show
            ? "bg-red-500 hover:bg-red-600"
            : "bg-green-500 hover:bg-green-600"
        }`}
      >
        {show ? "Hide Message" : "Show Message"}
      </button>

      <div className="mt-6">
        {show && (
          <div className="bg-blue-50 border border-blue-200 text-blue-700 p-4 rounded-lg">
            🚀 This message is controlled by useState boolean value.
          </div>
        )}
      </div>
    </div>
  );
}

export default VisibilityCard;
