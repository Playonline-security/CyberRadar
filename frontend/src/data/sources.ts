import type { Source } from "@/types";

/**
 * Fuentes de información ficticias, claramente identificadas como tales.
 * Se utilizan únicamente con fines de demostración académica del prototipo.
 * No corresponden a organizaciones reales.
 */
export const SOURCES: Source[] = [
  {
    id: "src-01",
    nombre: "Centro de Respuesta Cibernética Pereira",
    descripcion:
      "Fuente simulada. Centro de respuesta y divulgación de ciberseguridad orientado a la región de Pereira, Risaralda.",
    dominio: "crcp-ejemplo.co",
  },
  {
    id: "src-02",
    nombre: "Oficina de Seguridad Digital Pyme",
    descripcion:
      "Fuente simulada. Oficina que publica guías y alertas de seguridad pensadas para pequeñas y medianas empresas.",
    dominio: "osdp-ejemplo.co",
  },
  {
    id: "src-03",
    nombre: "Boletín CiberSeguro Risaralda",
    descripcion:
      "Fuente simulada. Boletín quincenal de amenazas y buenas prácticas de seguridad de la información.",
    dominio: "bcsr-ejemplo.co",
  },
];

export function getSourceById(id: string): Source | undefined {
  return SOURCES.find((s) => s.id === id);
}
