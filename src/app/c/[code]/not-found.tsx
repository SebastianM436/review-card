import Link from "next/link";

export default function CardNotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 px-5">
      <section className="w-full max-w-md rounded-3xl bg-white p-8 text-center shadow-lg">
        <div className="mb-4 text-5xl">🔍</div>

        <h1 className="mb-3 text-2xl font-bold text-gray-900">
          Tarjeta no encontrada
        </h1>

        <p className="mb-6 text-gray-600">
          Esta tarjeta no existe, fue desactivada o el código no es válido.
        </p>

        <Link
          href="/"
          className="inline-block rounded-xl bg-black px-6 py-3 font-semibold text-white"
        >
          Volver al inicio
        </Link>
      </section>
    </main>
  );
}