import { useNavigate } from "react-router-dom";

const languages = [
  { code: "en", name: "Inglês" },
  { code: "zh", name: "Chinês" },
];

export default function LanguageSelection() {
  const navigate = useNavigate();

  const handleSelect = (lang: string) => {
    localStorage.setItem("selectedLanguage", lang);
    navigate("/exercise");
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-white text-center p-6">
      <h2 className="text-3xl font-bold text-green-700 mb-6">Escolha um idioma</h2>
      <div className="flex gap-4">
        {languages.map((lang) => (
          <button
            key={lang.code}
            onClick={() => handleSelect(lang.code)}
            className="px-6 py-3 bg-green-500 text-white rounded-lg shadow hover:bg-green-600 transition"
          >
            {lang.name}
          </button>
        ))}
      </div>
    </div>
  );
}