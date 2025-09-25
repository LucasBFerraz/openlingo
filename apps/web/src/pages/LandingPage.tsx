import { useNavigate } from "react-router-dom";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-green-100 to-green-300 text-center p-6">
      <h1 className="text-5xl font-bold text-green-800 mb-4">OpenLingo</h1>
      <p className="text-lg text-gray-700 mb-6 max-w-xl">
        Uma versão open source inspirada no Duolingo para aprender idiomas de forma divertida.
      </p>
      <button
        onClick={() => navigate("/languages")}
        className="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700 transition"
      >
        Começar
      </button>
    </div>
  );
}