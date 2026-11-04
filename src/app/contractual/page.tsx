export const revalidate = 3600;

import type { Metadata } from "next";
import Link from "next/link";

import { contrato, entregables, servicio, resumen, type Fila } from "@/data/contrato";
import type { Estado } from "@/data/progreso";

export const metadata: Metadata = {
  title: "Contractual — Estado del proyecto",
  robots: { index: false, follow: false },
};

const ETIQUETA: Record<Estado, string> = {
  hecho: "Hecho",
  curso: "En curso",
  espera: "En espera",
  pendiente: "Pendiente",
};

const MARCA: Record<Estado, string> = {
  hecho: "bg-taupe",
  curso: "bg-ambar",
  espera: "border border-taupe bg-transparent",
  pendiente: "border border-linea bg-transparent",
};

function fechaLarga(iso: string) {
  const [a, m, d] = iso.split("-").map(Number);
  const meses = [
    "enero", "febrero", "marzo", "abril", "mayo", "junio",
    "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre",
  ];
  return `${d} de ${meses[m - 1]} de ${a}`;
}

function Tabla({ titulo, intro, filas }: { titulo: string; intro: string; filas: Fila[] }) {
  const r = resumen(filas);
  return (
    <section className="border-b border-linea py-14">
      <p className="rotulo text-taupe">{titulo}</p>
      <p className="mt-4 max-w-xl text-[15px] leading-relaxed font-light text-tinta-2">{intro}</p>
      <p className="mt-3 text-[13px] font-light text-tinta-3 tabular-nums">
        {r.hecho} hechos · {r.curso} en curso
        {r.espera ? ` · ${r.espera} en espera` : ""} · {r.pendiente} pendientes, de {r.total}
      </p>

      <div className="mt-9">
        {filas.map((f) => (
          <div
            key={f.t}
            className="grid gap-x-10 gap-y-2 border-t border-linea py-5 sm:grid-cols-[minmax(0,19rem)_1fr]"
          >
            <div>
              <h3 className="text-[15px] leading-snug font-normal text-tinta">{f.t}</h3>
              <p className="mt-2 flex items-center gap-2 text-[12px] font-light text-tinta-2">
                <span className={`size-[7px] shrink-0 rounded-full ${MARCA[f.estado]}`} aria-hidden="true" />
                {ETIQUETA[f.estado]}
              </p>
            </div>
            <div className="text-[14px] leading-relaxed font-light text-tinta-2">
              {f.hay !== "—" && <p>{f.hay}</p>}
              {f.falta && (
                <p className="mt-2">
                  <span className="rotulo mr-2 text-taupe">Falta</span>
                  {f.falta}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default function Contractual() {
  const e = resumen(entregables);
  const s = resumen(servicio);

  return (
    <main>
      <header className="bg-carbon px-6 pt-14 pb-16 sm:px-10 lg:px-16">
        <div className="mx-auto max-w-5xl">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
            <p className="rotulo font-display font-semibold tracking-[0.26em] text-arena">
              Alianza por la Minería Responsable
            </p>
            <Link
              href="/"
              className="rotulo rounded-full border border-ambar/45 px-4 py-2 text-arena transition-colors duration-200 hover:border-ambar hover:bg-ambar hover:text-carbon"
            >
              ← Volver al avance
            </Link>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:items-end">
            <div>
              <p className="rotulo text-arena/50">Contractual</p>
              <h1 className="mt-4 font-display text-[2.4rem] leading-[1.05] font-light text-hueso text-balance sm:text-5xl">
                Lo que pide el contrato y cómo va
              </h1>
              <p className="mt-6 max-w-md text-[15px] leading-relaxed font-light text-arena/70">
                {contrato.objeto}
              </p>
              <p className="mt-4 text-[13px] font-light text-arena/55">
                Contrato {contrato.referencia}
              </p>
            </div>

            <div className="border-t border-arena/15 pt-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <p className="rotulo text-arena/50">Entregables cumplidos</p>
              <p className="mt-3 font-display text-6xl leading-none font-light tabular-nums text-hueso">
                {e.hecho}
                <span className="text-3xl text-arena/45"> de {e.total}</span>
              </p>
              <div
                className="mt-6 h-px w-full bg-arena/15"
                role="img"
                aria-label={`${e.pct} por ciento del contrato`}
              >
                <div className="h-px bg-ambar" style={{ width: `${e.pct}%` }} />
              </div>
              <dl className="mt-6 space-y-2.5 text-[13px] font-light">
                <div className="flex justify-between gap-4">
                  <dt className="text-arena/50">Avance de entregables</dt>
                  <dd className="tabular-nums text-arena">{e.pct} %</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-arena/50">Avance del servicio</dt>
                  <dd className="tabular-nums text-arena">{s.pct} %</dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-arena/50">Actualizado</dt>
                  <dd className="text-arena">{fechaLarga(contrato.actualizado)}</dd>
                </div>
              </dl>
              <p className="mt-4 text-[12px] leading-relaxed font-light text-arena/45">
                Lo hecho cuenta entero y lo que está en curso, a medias.
              </p>
            </div>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-5xl px-6 sm:px-10 lg:px-16">
        <Tabla
          titulo="Los entregables"
          intro="Los doce productos que el contrato pide entregar, uno por uno."
          filas={entregables}
        />
        <Tabla
          titulo="El servicio"
          intro="Lo que el contrato dice que el servicio incluye, y cuánto de eso ya está."
          filas={servicio}
        />
        <p className="py-10 text-[13px] leading-relaxed font-light text-tinta-3">
          Esta vista compara lo pactado con lo hecho a la fecha. Cambia cuando avanza el trabajo.
        </p>
      </div>
    </main>
  );
}
