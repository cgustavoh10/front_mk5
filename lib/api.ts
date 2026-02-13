import {
  Codigo,
  MensajeWhatsApp,
  Sucursal,
  Usuario,
  TendenciaCanjeo,
  CanjeoPorSucursal,
  DistribucionEstado,
  PaginatedResponse,
  FiltrosCodigos,
} from "./types";
import {
  codigos,
  mensajesWhatsApp,
  sucursales,
  usuarios,
  tendenciaCanjeos,
  canjeosPorSucursal,
  distribucionEstados,
} from "./mock-data";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "";
const USE_MOCK = !API_BASE_URL;

async function fetchAPI<T>(endpoint: string, options?: RequestInit): Promise<T> {
  if (USE_MOCK) {
    throw new Error("Mock mode: use specific functions");
  }
  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    headers: { "Content-Type": "application/json", ...options?.headers },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`API Error: ${res.status} ${res.statusText}`);
  }
  return res.json();
}

export async function getCodigos(
  filtros: FiltrosCodigos = {},
  page = 1,
  pageSize = 10
): Promise<PaginatedResponse<Codigo>> {
  if (USE_MOCK) {
    let filtered = [...codigos];
    if (filtros.busqueda) {
      const q = filtros.busqueda.toLowerCase();
      filtered = filtered.filter(
        (c) =>
          c.codigo.toLowerCase().includes(q) ||
          c.cliente.toLowerCase().includes(q) ||
          c.telefono.includes(q)
      );
    }
    if (filtros.estado) {
      filtered = filtered.filter((c) => c.estado === filtros.estado);
    }
    if (filtros.sucursal) {
      filtered = filtered.filter((c) => c.sucursalId === filtros.sucursal);
    }
    const total = filtered.length;
    const start = (page - 1) * pageSize;
    const data = filtered.slice(start, start + pageSize);
    return { data, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
  }
  const params = new URLSearchParams({ page: String(page), pageSize: String(pageSize) });
  if (filtros.busqueda) params.set("busqueda", filtros.busqueda);
  if (filtros.estado) params.set("estado", filtros.estado);
  if (filtros.sucursal) params.set("sucursal", filtros.sucursal);
  return fetchAPI(`/api/codigos?${params}`);
}

export async function getCodigoById(id: string): Promise<Codigo | null> {
  if (USE_MOCK) {
    return codigos.find((c) => c.id === id) || null;
  }
  return fetchAPI(`/api/codigos/${id}`);
}

export async function getMensajesWhatsApp(): Promise<MensajeWhatsApp[]> {
  if (USE_MOCK) return mensajesWhatsApp;
  return fetchAPI("/api/mensajes");
}

export async function getMensajesByCodigo(codigoId: string): Promise<MensajeWhatsApp[]> {
  if (USE_MOCK) return mensajesWhatsApp.filter((m) => m.codigoId === codigoId);
  return fetchAPI(`/api/mensajes?codigoId=${codigoId}`);
}

export async function getSucursales(): Promise<Sucursal[]> {
  if (USE_MOCK) return sucursales;
  return fetchAPI("/api/sucursales");
}

export async function getUsuarios(): Promise<Usuario[]> {
  if (USE_MOCK) return usuarios;
  return fetchAPI("/api/usuarios");
}

export async function getTendenciaCanjeos(): Promise<TendenciaCanjeo[]> {
  if (USE_MOCK) return tendenciaCanjeos;
  return fetchAPI("/api/analytics/tendencia");
}

export async function getCanjeosPorSucursal(): Promise<CanjeoPorSucursal[]> {
  if (USE_MOCK) return canjeosPorSucursal;
  return fetchAPI("/api/analytics/por-sucursal");
}

export async function getDistribucionEstados(): Promise<DistribucionEstado[]> {
  if (USE_MOCK) return distribucionEstados;
  return fetchAPI("/api/analytics/distribucion");
}
