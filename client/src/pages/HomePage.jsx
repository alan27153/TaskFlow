import { Link } from "react-router-dom";

function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-black text-white flex flex-col">

      {/* Contenido principal */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-6 py-16 md:py-24">
        <h2 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
          Gestiona tus tareas con <span className="text-indigo-400">TaskFlow</span>
        </h2>

        <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-3xl">
          Proyecto full-stack MERN creado por <strong>Alan Daniel</strong> desde Lima, Perú.  
          Organiza, prioriza y completa tus pendientes de forma limpia y segura.
        </p>

        <div className="flex flex-col sm:flex-row gap-6">
          <Link
            to="/register"
            className="px-10 py-4 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-lg font-semibold transition transform hover:scale-105 shadow-xl shadow-indigo-900/40"
          >
            Comenzar ahora
          </Link>

          <Link
            to="/login"
            className="px-10 py-4 border-2 border-gray-600 hover:border-gray-400 rounded-xl text-lg font-semibold transition"
          >
            Ya tengo cuenta
          </Link>
        </div>

        {/* Pequeña sección de características para que se vea más trabajado */}
        <div className="grid md:grid-cols-3 gap-8 mt-20 w-full max-w-5xl">
          <div className="bg-gray-800/40 p-8 rounded-2xl border border-gray-700 hover:border-indigo-500/60 transition-all duration-300">
            <h3 className="text-2xl font-bold mb-4 text-indigo-300">Rápido y simple</h3>
            <p className="text-gray-400">
              Agrega tareas en segundos, marca completadas y elimina lo que ya no necesitas.
            </p>
          </div>

          <div className="bg-gray-800/40 p-8 rounded-2xl border border-gray-700 hover:border-indigo-500/60 transition-all duration-300">
            <h3 className="text-2xl font-bold mb-4 text-indigo-300">Seguro</h3>
            <p className="text-gray-400">
              Registro y login con JWT. Tus tareas solo las ves tú.
            </p>
          </div>

          <div className="bg-gray-800/40 p-8 rounded-2xl border border-gray-700 hover:border-indigo-500/60 transition-all duration-300">
            <h3 className="text-2xl font-bold mb-4 text-indigo-300">Hecho por mí</h3>
            <p className="text-gray-400">
              Proyecto personal MERN – React + Node.js + Express + MongoDB Atlas
            </p>
          </div>
        </div>
      </main>

      {/* Footer discreto */}
      <footer className="py-8 text-center text-gray-500 text-sm border-t border-gray-800">
        © {new Date().getFullYear()} Alan Daniel – Proyecto personal MERN
      </footer>
    </div>
  );
}

export default HomePage;