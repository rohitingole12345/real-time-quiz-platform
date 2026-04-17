import { useNavigate } from "react-router-dom";

export default function Result() {
  const name = localStorage.getItem("username");
  const score = localStorage.getItem("score");
  const navigate = useNavigate();

  return (
    <div className="h-screen flex items-center justify-center bg-[#020617]">
      <div className="bg-[#0f172a] p-10 rounded-2xl text-center shadow-xl w-[350px]">

        <h1 className="text-3xl text-white font-bold mb-4">
          🎉 Game Over
        </h1>

        <p className="text-gray-400 mb-2">{name}</p>

        <p className="text-2xl text-green-400 font-semibold mb-6">
          Score: {score}
        </p>

        <button
          onClick={() => navigate("/")}
          className="bg-blue-600 hover:bg-blue-700 text-white w-full py-3 rounded-lg transition"
        >
          Play Again 🔄
        </button>

      </div>
    </div>
  );
}