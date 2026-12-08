export type Category = "amenazas" | "vulnerabilidades" | "alertas" | "recomendaciones";

export type Severity = "critica" | "alta" | "media" | "baja" | null;

export type Source = {
  id: string;
  nombre: string;
  descripcion: string;
  dominio: string;
};

export type Publication = {
  id: string;
  slug: string;
  titulo: string;
  resumen: string;
  contenido: string;
  categoria: Category;
  fuente: string;
  fecha: string; // ISO string
  imagen: string;
  imagenAlt?: string;
  severidad?: Severity;
  recomendaciones?: string[];
  relacionadaIds?: string[];
};

export type AuthUser = {
  nombre: string;
  email: string;
  rol: "invitado" | "usuario";
};

export type FilterState = {
  query: string;
  categoria: Category | "todas";
  fuente: string | "todas";
  fecha: "todas" | "7d" | "30d" | "90d";
  sort: "recientes" | "antiguas";
};
