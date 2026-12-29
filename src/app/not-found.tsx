import Link from "next/link";

export default function NotFound() {
  return (
    <section className="pb-24 pt-36">
      <div className="wrap max-w-2xl space-y-6 text-center">
        <span className="inline-flex rounded-full bg-[#c8101a] px-4 py-1 font-mono text-xs font-bold uppercase text-white">
          Error 404
        </span>
        <h1 className="ravel-h text-5xl sm:text-7xl">Página no encontrada.</h1>
        <p className="text-base text-[#100d0c]/75">
          La guía o herramienta que buscas no existe o ha cambiado de dirección. Puedes volver a la
          portada o calcular el rendimiento de tu próximo lote de queso.
        </p>
        <div className="flex flex-wrap justify-center gap-4 pt-2">
          <Link href="/" className="btn text-base">
            Volver a Inicio
          </Link>
          <Link href="/calculadora-rendimiento/" className="more">
            Ir a la Calculadora
          </Link>
        </div>
      </div>
    </section>
  );
}
