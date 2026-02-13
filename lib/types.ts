export type CodigoEstado = "generado" | "enviado" | "entregado" | "canjeado" | "expirado";

export type MensajeEstado = "enviado" | "entregado" | "leido" | "fallido";

export type UsuarioRol = "admin" | "operador" | "supervisor";

export type UsuarioEstado = "activo" | "inactivo";

export type SucursalEstado = "activa" | "inactiva";

export interface Codigo {
  id: string;
  codigo: string;
  cliente: string;
  telefono: string;
  sucursal: string;
  sucursalId: string;
  estado: CodigoEstado;
  fechaCreacion: string;
  fechaEnvio: string | null;
  fechaEntrega: string | null;
  fechaCanjeo: string | null;
  fechaExpiracion: string;
  descuento: number;
  tipo: "porcentaje" | "monto_fijo";
}

export interface MensajeWhatsApp {
  id: string;
  codigoId: string;
  telefono: string;
  cliente: string;
  estado: MensajeEstado;
  fechaEnvio: string;
  fechaEntrega: string | null;
  fechaLectura: string | null;
  error: string | null;
  costoUsd: number;
}

export interface Sucursal {
  id: string;
  nombre: string;
  direccion: string;
  estado: SucursalEstado;
  codigosGenerados: number;
  codigosCanjeados: number;
}

export interface Usuario {
  id: string;
  nombre: string;
  email: string;
  rol: UsuarioRol;
  sucursal: string;
  sucursalId: string;
  estado: UsuarioEstado;
  ultimoAcceso: string;
}

export interface KPI {
  label: string;
  value: string | number;
  change?: number;
  icon?: string;
}

export interface TimelineEvent {
  estado: CodigoEstado | MensajeEstado;
  fecha: string;
  descripcion: string;
}

export interface TendenciaCanjeo {
  fecha: string;
  canjeos: number;
  envios: number;
}

export interface CanjeoPorSucursal {
  sucursal: string;
  canjeos: number;
  generados: number;
}

export interface DistribucionEstado {
  estado: CodigoEstado;
  cantidad: number;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface FiltrosCodigos {
  busqueda?: string;
  estado?: CodigoEstado | "";
  sucursal?: string;
  fechaDesde?: string;
  fechaHasta?: string;
}

export interface ErrorAPI {
  message: string;
  code: string;
  status: number;
}
