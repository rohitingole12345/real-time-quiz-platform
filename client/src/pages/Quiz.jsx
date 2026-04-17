import { useState, useEffect } from "react";
import { questions } from "../data/questions";
import { useNavigate } from "react-router-dom";

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(10);

  const navigate = useNavigate();
  const current = questions[index];

  // Timer logic
  useEffect(() => {
    if (time > 0) {
      const timer = setTimeout(() => setTime(time - 1), 1000);
      return () => clearTimeout(timer);
    } else {
      nextQuestion();
    }
  }, [time]);

  const handleAnswer = (option) => {
    if (option === current.answer) {
      setScore(score + 1);
    }
    nextQuestion();
  };

  const nextQuestion = () => {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setTime(10);
    } else {
      localStorage.setItem("score", score);
      navigate("/result");
    }
  };

  // Progress bar %
  const progress = (time / 10) * 100;

  return (
    <div className="h-screen flex items-center justify-center bg-[#020617]">
      <div className="bg-[#0f172a] p-8 rounded-2xl shadow-xl w-[420px]">

        {/* Header */}
        <div className="flex justify-between text-gray-400 mb-4">
          <span>Q {index + 1}/{questions.length}</span>
          <span>Score: {score}</span>
        </div>

        {/* Question */}
        <h2 className="text-white text-xl font-semibold mb-6">
          {current.question}
        </h2>

        {/* Timer Bar */}
        <div className="w-full bg-gray-700 h-2 rounded mb-6">
          <div
            className="bg-green-500 h-2 rounded transition-all"
            style={{ width: `${progress}%` }}
          ></div>
        </div>

        {/* Options */}
        <div className="space-y-3">
          {current.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleAnswer(opt)}
              className="w-full text-left p-3 rounded-lg bg-[#1e293b] text-white hover:bg-blue-600 transition"
            >
              {opt}
            </button>
          ))}
        </div>

      </div>
    </div>
  );
}