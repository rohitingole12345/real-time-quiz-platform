import { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Lobby() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleStart = () => {
    if (!name) return alert("Enter your name");
    localStorage.setItem("username", name);
    navigate("/quiz");
  };

  return (
    <div className="h-screen flex items-center justify-center bg-[#0f172a]">
      <div className="bg-[#1e293b] p-10 rounded-2xl shadow-2xl w-[350px] text-center">

        <h1 className="text-3xl font-bold text-white mb-6">
          Quiz Battle ⚡
        </h1>

        <input
          className="w-full p-3 rounded-lg bg-[#0f172a] text-white border border-gray-600 focus:outline-none focus:border-blue-500"
          placeholder="Enter your name"
          onChange={(e) => setName(e.target.value)}
        />

        <button
          onClick={handleStart}
          className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold transition"
        >
          Start Game 🚀
        </button>

      </div>
    </div>
  );
}