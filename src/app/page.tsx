export default function Home() {
  return (
    <main className="max-w-3xl mx-auto p-10">
      
      <h1 className="text-4xl font-bold mb-2">
        Hola, soy [Tu Nombre]
      </h1>

      <p className="text-lg text-gray-600 mb-6">
        Data Analyst | SQL | Python | Bases de datos
      </p>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">Sobre mí</h2>
        <p>
          Me especializo en análisis de datos, consultas SQL y automatización con Python.
          Busco oportunidades en análisis de datos o bases de datos.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">Skills</h2>
        <ul className="list-disc pl-5">
          <li>SQL (PostgreSQL / MySQL)</li>
          <li>Python (Pandas, análisis de datos)</li>
          <li>Bases de datos relacionales</li>
          <li>Visualización de datos</li>
        </ul>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold mb-2">Proyectos</h2>

        <div className="border p-4 rounded mb-3">
          <h3 className="font-bold">📊 Análisis de ventas</h3>
          <p>Python + Pandas + limpieza de datos + insights de negocio.</p>
        </div>

        <div className="border p-4 rounded">
          <h3 className="font-bold">🗃️ Base de datos SQL</h3>
          <p>Diseño de BD relacional con consultas avanzadas (JOIN, GROUP BY).</p>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-semibold mb-2">Contacto</h2>
        <p>GitHub: tu usuario</p>
        <p>Email: tu correo</p>
      </section>

    </main>
  );
}