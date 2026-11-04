/**
 * Lo que pide el contrato de consultoría (ARM-2026-032) y cómo va.
 *
 * Es la fuente de la vista /contractual. Se compara con las cláusulas segunda
 * («descripción del servicio») y tercera («entregables») y con su garantía.
 *
 * No incluye honorarios, forma de pago, cláusulas de terminación ni datos
 * personales: la página es pública (ver progreso.ts).
 *
 * Mismos estados que el resto de la página: hecho | curso | espera | pendiente.
 * `hay` es lo que ya existe, en una frase; `falta` es lo que queda para darlo
 * por entregado. Se actualiza junto con progreso.ts.
 */

import type { Estado } from "./progreso";

export const contrato = {
  referencia: "ARM-2026-032",
  objeto:
    "Gestionar la actualización de los sitios web de Fairmined, ARM y CRAFT para que sean funcionales, estables y respondan a las necesidades de la organización, con visitantes de todo el mundo.",
  actualizado: "2026-11-04",
};

export type Fila = { t: string; estado: Estado; hay: string; falta?: string };

/** Cláusula tercera: los doce productos que se entregan. */
export const entregables: Fila[] = [
  {
    t: "Cronograma de actividades",
    estado: "hecho",
    hay: "Las siete fases con fechas y entregables, publicadas en esta página.",
  },
  {
    t: "Back up de los contenidos de los sitios",
    estado: "hecho",
    hay: "Copia de resguardo entregada a ARM: 19.228 registros y 10,4 GB de archivos, verificada uno a uno.",
  },
  {
    t: "Documento de arquitectura técnica",
    estado: "curso",
    hay: "Modelo de contenido, arquitectura de tres sitios independientes sobre un gestor compartido y guía de mudanza escritos.",
    falta: "Reunirlos en el documento formal con el diagrama.",
  },
  {
    t: "Documento de diseño UI/UX aprobado",
    estado: "curso",
    hay: "Los tres sitios ya se pueden recorrer: CRAFT y Fairmined con sus comentarios atendidos; ARM, en su primera pasada.",
    falta: "La aprobación de ARM, y la estructura nueva de Fairmined.",
  },
  {
    t: "Sitios web desarrollados (pruebas)",
    estado: "curso",
    hay: "CRAFT y Fairmined, idénticos a los de hoy página por página, y ARM con 1.895 fichas. Los tres en línea de pruebas.",
    falta: "El diseño final de ARM, el de las imágenes de CRAFT y la estructura nueva de Fairmined.",
  },
  {
    t: "CMS configurado y documentado",
    estado: "curso",
    hay: "El gestor de contenidos está en línea, a nombre de ARM, con tipos de contenido y vista previa.",
    falta: "El manual de uso para el equipo.",
  },
  {
    t: "Scripts y reporte de migración de datos",
    estado: "curso",
    hay: "Los scripts de los tres sitios y las comparaciones página por página: CRAFT 97 de 97 iguales, Fairmined 198 de 200 (las otras dos dan error también en el sitio de hoy).",
    falta: "El reporte formal de verificación, con ARM incluido.",
  },
  {
    t: "Mapa de redirecciones y SEO",
    estado: "curso",
    hay: "Los tres sitios conservan las direcciones de hoy y las 1.599 de los documentos.",
    falta: "El listado formal de direcciones y la lista de buenas prácticas de SEO.",
  },
  {
    t: "Sitios en producción",
    estado: "pendiente",
    hay: "Los tres están listos para recibir el dominio.",
    falta: "La aprobación de ARM y el cambio de los dominios.",
  },
  {
    t: "Código fuente y accesos",
    estado: "curso",
    hay: "Los repositorios, el gestor y el alojamiento ya están en cuentas de ARM.",
    falta: "La entrega formal y el cambio de contraseñas por el equipo.",
  },
  {
    t: "Manual técnico y de usuario",
    estado: "pendiente",
    hay: "Hay guía técnica de la mudanza y de las cuentas.",
    falta: "El manual de uso del gestor y de mantenimiento.",
  },
  {
    t: "Informe de cierre y garantía",
    estado: "pendiente",
    hay: "—",
    falta: "El acta de entrega, al salir a producción.",
  },
];

/** Cláusula segunda: lo que el servicio incluye. */
export const servicio: Fila[] = [
  {
    t: "Diagnóstico de los contenidos",
    estado: "hecho",
    hay: "Inventario de las 10.369 direcciones y análisis de cómo está organizado cada sitio.",
  },
  {
    t: "Copia de respaldo sin pérdida de direcciones ni fichas",
    estado: "hecho",
    hay: "Verificada: no faltó nada.",
  },
  {
    t: "Base de datos estructurada",
    estado: "hecho",
    hay: "Un proyecto de gestor compartido, con 3.244 fichas. No aplica autenticación de usuarios.",
  },
  {
    t: "Migración completa: catálogo, imágenes, metadatos y relaciones",
    estado: "curso",
    hay: "CRAFT y Fairmined migrados y comparados; ARM con su primera pasada.",
    falta: "Verificar ARM y terminar lo que ARM revise.",
  },
  {
    t: "Despliegue con CDN global",
    estado: "hecho",
    hay: "Los tres sitios se sirven desde la red global de Vercel.",
  },
  {
    t: "Sitios ágiles con la identidad visual de cada marca",
    estado: "curso",
    hay: "CRAFT y Fairmined con su identidad; la portada de ARM en trabajo.",
    falta: "El diseño de ARM y las imágenes nuevas de CRAFT.",
  },
  {
    t: "Catálogo de proveedores y mapa de actores de Fairmined",
    estado: "hecho",
    hay: "Catálogo de 40 proveedores con filtros y mapa de 279 actores, con los cuatro tipos que pidió ARM.",
    falta: "Cargar la base de actores que ARM actualiza.",
  },
  {
    t: "CMS desacoplado, sin riesgo para el sitio en producción",
    estado: "hecho",
    hay: "El equipo edita en el gestor y el sitio se renueva solo.",
  },
  {
    t: "Conservación de las direcciones, en especial publicaciones e informes",
    estado: "curso",
    hay: "Se conservan en CRAFT y Fairmined.",
    falta: "Comprobarlo en ARM, informes y publicaciones.",
  },
  {
    t: "Interfaces responsivas y accesibles",
    estado: "curso",
    hay: "Diseñadas para pantalla ancha y de teléfono.",
    falta: "Una pasada de accesibilidad al cierre.",
  },
  {
    t: "Formularios, bases de datos y servicios de terceros",
    estado: "espera",
    hay: "El formulario de CRAFT abre el correo.",
    falta: "Saber a dónde envían los formularios de Fairmined.",
  },
  {
    t: "Seguridad, respaldo, actualización y recuperación",
    estado: "curso",
    hay: "Claves solo de lectura en los sitios, respaldo completo y los avisos del gestor protegidos con secreto.",
    falta: "La verificación en dos pasos y las alertas de dependencias, que se activan en la entrega.",
  },
  {
    t: "Propuesta de estrategia web que dé coherencia a los tres sitios",
    estado: "curso",
    hay: "Modelo de contenido compartido y agrupaciones de Fairmined para decidir.",
    falta: "Validar la estructura nueva que propone ARM.",
  },
  {
    t: "Hoja de ruta de datos y analítica",
    estado: "pendiente",
    hay: "—",
    falta: "Herramientas de analítica e indicadores.",
  },
  {
    t: "Taller de sensibilización con el equipo de ARM",
    estado: "pendiente",
    hay: "—",
    falta: "Al entregar.",
  },
  {
    t: "Garantía técnica de tres meses",
    estado: "pendiente",
    hay: "—",
    falta: "Empieza con la salida a producción.",
  },
];

export function resumen(filas: Fila[]) {
  const n = (e: Estado) => filas.filter((f) => f.estado === e).length;
  return {
    total: filas.length,
    hecho: n("hecho"),
    curso: n("curso"),
    espera: n("espera"),
    pendiente: n("pendiente"),
    /* Lo hecho cuenta entero y lo que está en curso, a medias: da un número
       honesto sin fingir que «en curso» es «listo». */
    pct: Math.round(((n("hecho") + n("curso") * 0.5) / filas.length) * 100),
  };
}
