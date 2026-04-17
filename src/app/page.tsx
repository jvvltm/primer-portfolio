export default function Home() {
  return (
    <main className="p-10 max-w-3xl mx-auto">
      <h1 className="text-4xl font-bold mb-4">
        Hola, soy [Tu Nombre]
      </h1>

      <p className="text-lg mb-6">
        Data Analyst especializado en SQL y Python
      </p>

      <h2 className="text-2xl font-semibold mb-2">
        Proyectos
      </h2>

      <ul className="space-y-2">
        <li className="border p-3 rounded">
          📊 Análisis de ventas con Python
        </li>
        <li className="border p-3 rounded">
          🗃️ Base de datos e-commerce (SQL)
        </li>
      </ul>

      <h2 className="text-2xl font-semibold mt-6 mb-2">
        Contacto
      </h2>

      <p>GitHub: tu-link</p>
    </main>
  );
}