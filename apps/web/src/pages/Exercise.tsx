import { useState } from "react";

const exercises: Record<string, { question: string; audio: string; options: string[]; answer: string }> = {
  en: {
    question: "Como se diz 'Olá' em inglês?",
    audio: "/audio/hello.mp3",
    options: ["Hello", "Bye", "Thanks", "Good"],
    answer: "Hello",
  },
  zh: {
    question: "Como se diz 'Olá' em chinês?",
    audio: "/audio/nihao.mp3",
    options: ["你好", "谢谢", "再见", "好"],
    answer: "你好",
  },
};

export default function Exercise() {
  const lang = localStorage.getItem("selectedLanguage") || "en";
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleCheck = (option: string) => {
    setSelected(option);
    if (option === exercises[lang].answer) {
      setFeedback("✅ Correto!");
    } else {
      setFeedback("❌ Tente novamente.");
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 p-6 text-center">
      <h2 className="text-2xl font-bold mb-4">{exercises[lang].question}</h2>
      <audio controls className="mb-6">
        <source src={exercises[lang].audio} type="audio/mpeg" />
      </audio>
      <div className="grid grid-cols-2 gap-4 mb-4">
        {exercises[lang].options.map((opt) => (
          <button
            key={opt}
            onClick={() => handleCheck(opt)}
            className={`px-4 py-2 rounded-lg shadow transition ${
              selected === opt ? "bg-green-600 text-white" : "bg-white border"
            }`}
          >
            {opt}
          </button>
        ))}
      </div>
      {feedback && <p className="text-lg font-semibold">{feedback}</p>}
    </div>
  );
}