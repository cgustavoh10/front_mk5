import {
  Codigo,
  MensajeWhatsApp,
  Sucursal,
  Usuario,
  TendenciaCanjeo,
  CanjeoPorSucursal,
  DistribucionEstado,
} from "./types";

export const sucursales: Sucursal[] = [
  { id: "s1", nombre: "Centro", direccion: "Av. Principal 100, Centro", estado: "activa", codigosGenerados: 320, codigosCanjeados: 185 },
  { id: "s2", nombre: "Norte", direccion: "Blvd. Norte 450, Col. Industrial", estado: "activa", codigosGenerados: 280, codigosCanjeados: 142 },
  { id: "s3", nombre: "Sur", direccion: "Calz. Sur 780, Zona Residencial", estado: "activa", codigosGenerados: 195, codigosCanjeados: 98 },
  { id: "s4", nombre: "Poniente", direccion: "Av. Poniente 230, Plaza Mayor", estado: "activa", codigosGenerados: 150, codigosCanjeados: 67 },
  { id: "s5", nombre: "Oriente", direccion: "Calle Oriente 90, Centro Comercial", estado: "inactiva", codigosGenerados: 85, codigosCanjeados: 30 },
];

export const usuarios: Usuario[] = [
  { id: "u1", nombre: "Carlos Martinez", email: "carlos@mk5.com", rol: "admin", sucursal: "Centro", sucursalId: "s1", estado: "activo", ultimoAcceso: "2026-02-12T10:30:00" },
  { id: "u2", nombre: "Ana Lopez", email: "ana@mk5.com", rol: "supervisor", sucursal: "Norte", sucursalId: "s2", estado: "activo", ultimoAcceso: "2026-02-11T15:45:00" },
  { id: "u3", nombre: "Miguel Torres", email: "miguel@mk5.com", rol: "operador", sucursal: "Centro", sucursalId: "s1", estado: "activo", ultimoAcceso: "2026-02-12T08:15:00" },
  { id: "u4", nombre: "Laura Garcia", email: "laura@mk5.com", rol: "operador", sucursal: "Sur", sucursalId: "s3", estado: "activo", ultimoAcceso: "2026-02-10T12:00:00" },
  { id: "u5", nombre: "Pedro Sanchez", email: "pedro@mk5.com", rol: "supervisor", sucursal: "Poniente", sucursalId: "s4", estado: "inactivo", ultimoAcceso: "2026-01-28T09:30:00" },
  { id: "u6", nombre: "Sofia Ramirez", email: "sofia@mk5.com", rol: "operador", sucursal: "Norte", sucursalId: "s2", estado: "activo", ultimoAcceso: "2026-02-12T11:00:00" },
];

export const codigos: Codigo[] = [
  { id: "c1", codigo: "MK5-PROMO-001", cliente: "Juan Perez", telefono: "+52 55 1234 5678", sucursal: "Centro", sucursalId: "s1", estado: "canjeado", fechaCreacion: "2026-01-15T10:00:00", fechaEnvio: "2026-01-15T10:05:00", fechaEntrega: "2026-01-15T10:06:00", fechaCanjeo: "2026-01-18T14:30:00", fechaExpiracion: "2026-02-15T23:59:59", descuento: 15, tipo: "porcentaje" },
  { id: "c2", codigo: "MK5-PROMO-002", cliente: "Maria Rodriguez", telefono: "+52 55 2345 6789", sucursal: "Norte", sucursalId: "s2", estado: "enviado", fechaCreacion: "2026-01-20T09:00:00", fechaEnvio: "2026-01-20T09:02:00", fechaEntrega: null, fechaCanjeo: null, fechaExpiracion: "2026-02-20T23:59:59", descuento: 50, tipo: "monto_fijo" },
  { id: "c3", codigo: "MK5-PROMO-003", cliente: "Roberto Gomez", telefono: "+52 55 3456 7890", sucursal: "Centro", sucursalId: "s1", estado: "canjeado", fechaCreacion: "2026-01-22T11:30:00", fechaEnvio: "2026-01-22T11:32:00", fechaEntrega: "2026-01-22T11:33:00", fechaCanjeo: "2026-01-25T16:00:00", fechaExpiracion: "2026-02-22T23:59:59", descuento: 20, tipo: "porcentaje" },
  { id: "c4", codigo: "MK5-PROMO-004", cliente: "Patricia Hernandez", telefono: "+52 55 4567 8901", sucursal: "Sur", sucursalId: "s3", estado: "expirado", fechaCreacion: "2025-12-01T08:00:00", fechaEnvio: "2025-12-01T08:03:00", fechaEntrega: "2025-12-01T08:04:00", fechaCanjeo: null, fechaExpiracion: "2026-01-01T23:59:59", descuento: 10, tipo: "porcentaje" },
  { id: "c5", codigo: "MK5-PROMO-005", cliente: "Fernando Diaz", telefono: "+52 55 5678 9012", sucursal: "Norte", sucursalId: "s2", estado: "entregado", fechaCreacion: "2026-02-01T14:00:00", fechaEnvio: "2026-02-01T14:02:00", fechaEntrega: "2026-02-01T14:03:00", fechaCanjeo: null, fechaExpiracion: "2026-03-01T23:59:59", descuento: 25, tipo: "porcentaje" },
  { id: "c6", codigo: "MK5-PROMO-006", cliente: "Lucia Morales", telefono: "+52 55 6789 0123", sucursal: "Poniente", sucursalId: "s4", estado: "generado", fechaCreacion: "2026-02-10T16:00:00", fechaEnvio: null, fechaEntrega: null, fechaCanjeo: null, fechaExpiracion: "2026-03-10T23:59:59", descuento: 30, tipo: "monto_fijo" },
  { id: "c7", codigo: "MK5-PROMO-007", cliente: "Diego Vargas", telefono: "+52 55 7890 1234", sucursal: "Centro", sucursalId: "s1", estado: "canjeado", fechaCreacion: "2026-01-28T10:00:00", fechaEnvio: "2026-01-28T10:01:00", fechaEntrega: "2026-01-28T10:02:00", fechaCanjeo: "2026-02-02T11:15:00", fechaExpiracion: "2026-02-28T23:59:59", descuento: 15, tipo: "porcentaje" },
  { id: "c8", codigo: "MK5-PROMO-008", cliente: "Carmen Ruiz", telefono: "+52 55 8901 2345", sucursal: "Sur", sucursalId: "s3", estado: "enviado", fechaCreacion: "2026-02-05T09:30:00", fechaEnvio: "2026-02-05T09:32:00", fechaEntrega: null, fechaCanjeo: null, fechaExpiracion: "2026-03-05T23:59:59", descuento: 20, tipo: "porcentaje" },
  { id: "c9", codigo: "MK5-PROMO-009", cliente: "Andres Flores", telefono: "+52 55 9012 3456", sucursal: "Norte", sucursalId: "s2", estado: "canjeado", fechaCreacion: "2026-01-10T13:00:00", fechaEnvio: "2026-01-10T13:03:00", fechaEntrega: "2026-01-10T13:04:00", fechaCanjeo: "2026-01-15T10:45:00", fechaExpiracion: "2026-02-10T23:59:59", descuento: 100, tipo: "monto_fijo" },
  { id: "c10", codigo: "MK5-PROMO-010", cliente: "Isabel Mendoza", telefono: "+52 55 0123 4567", sucursal: "Poniente", sucursalId: "s4", estado: "entregado", fechaCreacion: "2026-02-08T15:00:00", fechaEnvio: "2026-02-08T15:01:00", fechaEntrega: "2026-02-08T15:02:00", fechaCanjeo: null, fechaExpiracion: "2026-03-08T23:59:59", descuento: 10, tipo: "porcentaje" },
  { id: "c11", codigo: "MK5-PROMO-011", cliente: "Ricardo Navarro", telefono: "+52 55 1111 2222", sucursal: "Centro", sucursalId: "s1", estado: "canjeado", fechaCreacion: "2026-01-05T08:00:00", fechaEnvio: "2026-01-05T08:02:00", fechaEntrega: "2026-01-05T08:03:00", fechaCanjeo: "2026-01-10T17:30:00", fechaExpiracion: "2026-02-05T23:59:59", descuento: 15, tipo: "porcentaje" },
  { id: "c12", codigo: "MK5-PROMO-012", cliente: "Teresa Castillo", telefono: "+52 55 3333 4444", sucursal: "Norte", sucursalId: "s2", estado: "expirado", fechaCreacion: "2025-12-10T10:00:00", fechaEnvio: "2025-12-10T10:02:00", fechaEntrega: "2025-12-10T10:03:00", fechaCanjeo: null, fechaExpiracion: "2026-01-10T23:59:59", descuento: 20, tipo: "porcentaje" },
  { id: "c13", codigo: "MK5-PROMO-013", cliente: "Oscar Reyes", telefono: "+52 55 5555 6666", sucursal: "Sur", sucursalId: "s3", estado: "generado", fechaCreacion: "2026-02-11T12:00:00", fechaEnvio: null, fechaEntrega: null, fechaCanjeo: null, fechaExpiracion: "2026-03-11T23:59:59", descuento: 50, tipo: "monto_fijo" },
  { id: "c14", codigo: "MK5-PROMO-014", cliente: "Monica Silva", telefono: "+52 55 7777 8888", sucursal: "Centro", sucursalId: "s1", estado: "enviado", fechaCreacion: "2026-02-09T14:00:00", fechaEnvio: "2026-02-09T14:01:00", fechaEntrega: null, fechaCanjeo: null, fechaExpiracion: "2026-03-09T23:59:59", descuento: 25, tipo: "porcentaje" },
  { id: "c15", codigo: "MK5-PROMO-015", cliente: "Alejandro Cruz", telefono: "+52 55 9999 0000", sucursal: "Poniente", sucursalId: "s4", estado: "canjeado", fechaCreacion: "2026-01-25T09:00:00", fechaEnvio: "2026-01-25T09:03:00", fechaEntrega: "2026-01-25T09:04:00", fechaCanjeo: "2026-01-30T13:20:00", fechaExpiracion: "2026-02-25T23:59:59", descuento: 15, tipo: "porcentaje" },
];

export const mensajesWhatsApp: MensajeWhatsApp[] = [
  { id: "m1", codigoId: "c1", telefono: "+52 55 1234 5678", cliente: "Juan Perez", estado: "leido", fechaEnvio: "2026-01-15T10:05:00", fechaEntrega: "2026-01-15T10:06:00", fechaLectura: "2026-01-15T10:30:00", error: null, costoUsd: 0.05 },
  { id: "m2", codigoId: "c2", telefono: "+52 55 2345 6789", cliente: "Maria Rodriguez", estado: "enviado", fechaEnvio: "2026-01-20T09:02:00", fechaEntrega: null, fechaLectura: null, error: null, costoUsd: 0.05 },
  { id: "m3", codigoId: "c3", telefono: "+52 55 3456 7890", cliente: "Roberto Gomez", estado: "leido", fechaEnvio: "2026-01-22T11:32:00", fechaEntrega: "2026-01-22T11:33:00", fechaLectura: "2026-01-22T12:00:00", error: null, costoUsd: 0.05 },
  { id: "m4", codigoId: "c4", telefono: "+52 55 4567 8901", cliente: "Patricia Hernandez", estado: "entregado", fechaEnvio: "2025-12-01T08:03:00", fechaEntrega: "2025-12-01T08:04:00", fechaLectura: null, error: null, costoUsd: 0.05 },
  { id: "m5", codigoId: "c5", telefono: "+52 55 5678 9012", cliente: "Fernando Diaz", estado: "entregado", fechaEnvio: "2026-02-01T14:02:00", fechaEntrega: "2026-02-01T14:03:00", fechaLectura: null, error: null, costoUsd: 0.05 },
  { id: "m6", codigoId: "c7", telefono: "+52 55 7890 1234", cliente: "Diego Vargas", estado: "leido", fechaEnvio: "2026-01-28T10:01:00", fechaEntrega: "2026-01-28T10:02:00", fechaLectura: "2026-01-28T10:15:00", error: null, costoUsd: 0.05 },
  { id: "m7", codigoId: "c8", telefono: "+52 55 8901 2345", cliente: "Carmen Ruiz", estado: "enviado", fechaEnvio: "2026-02-05T09:32:00", fechaEntrega: null, fechaLectura: null, error: null, costoUsd: 0.05 },
  { id: "m8", codigoId: "c9", telefono: "+52 55 9012 3456", cliente: "Andres Flores", estado: "leido", fechaEnvio: "2026-01-10T13:03:00", fechaEntrega: "2026-01-10T13:04:00", fechaLectura: "2026-01-10T14:00:00", error: null, costoUsd: 0.05 },
  { id: "m9", codigoId: "c10", telefono: "+52 55 0123 4567", cliente: "Isabel Mendoza", estado: "entregado", fechaEnvio: "2026-02-08T15:01:00", fechaEntrega: "2026-02-08T15:02:00", fechaLectura: null, error: null, costoUsd: 0.05 },
  { id: "m10", codigoId: "c11", telefono: "+52 55 1111 2222", cliente: "Ricardo Navarro", estado: "leido", fechaEnvio: "2026-01-05T08:02:00", fechaEntrega: "2026-01-05T08:03:00", fechaLectura: "2026-01-05T09:00:00", error: null, costoUsd: 0.05 },
  { id: "m11", codigoId: "c12", telefono: "+52 55 3333 4444", cliente: "Teresa Castillo", estado: "fallido", fechaEnvio: "2025-12-10T10:02:00", fechaEntrega: null, fechaLectura: null, error: "Numero no registrado en WhatsApp", costoUsd: 0.00 },
  { id: "m12", codigoId: "c14", telefono: "+52 55 7777 8888", cliente: "Monica Silva", estado: "enviado", fechaEnvio: "2026-02-09T14:01:00", fechaEntrega: null, fechaLectura: null, error: null, costoUsd: 0.05 },
  { id: "m13", codigoId: "c15", telefono: "+52 55 9999 0000", cliente: "Alejandro Cruz", estado: "leido", fechaEnvio: "2026-01-25T09:03:00", fechaEntrega: "2026-01-25T09:04:00", fechaLectura: "2026-01-25T09:30:00", error: null, costoUsd: 0.05 },
  { id: "m14", codigoId: "c2", telefono: "+52 55 2345 6789", cliente: "Maria Rodriguez", estado: "fallido", fechaEnvio: "2026-01-19T16:00:00", fechaEntrega: null, fechaLectura: null, error: "Timeout de conexion con la API de WhatsApp", costoUsd: 0.00 },
  { id: "m15", codigoId: "c8", telefono: "+52 55 8901 2345", cliente: "Carmen Ruiz", estado: "fallido", fechaEnvio: "2026-02-04T08:00:00", fechaEntrega: null, fechaLectura: null, error: "Plantilla de mensaje no aprobada", costoUsd: 0.00 },
];

function generateLast30DaysTrend(): TendenciaCanjeo[] {
  const data: TendenciaCanjeo[] = [];
  const now = new Date("2026-02-12");
  for (let i = 29; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];
    data.push({
      fecha: dateStr,
      canjeos: Math.floor(Math.random() * 15) + 2,
      envios: Math.floor(Math.random() * 20) + 5,
    });
  }
  return data;
}

export const tendenciaCanjeos: TendenciaCanjeo[] = generateLast30DaysTrend();

export const canjeosPorSucursal: CanjeoPorSucursal[] = sucursales
  .filter((s) => s.estado === "activa")
  .map((s) => ({
    sucursal: s.nombre,
    canjeos: s.codigosCanjeados,
    generados: s.codigosGenerados,
  }));

export const distribucionEstados: DistribucionEstado[] = [
  { estado: "generado", cantidad: codigos.filter((c) => c.estado === "generado").length },
  { estado: "enviado", cantidad: codigos.filter((c) => c.estado === "enviado").length },
  { estado: "entregado", cantidad: codigos.filter((c) => c.estado === "entregado").length },
  { estado: "canjeado", cantidad: codigos.filter((c) => c.estado === "canjeado").length },
  { estado: "expirado", cantidad: codigos.filter((c) => c.estado === "expirado").length },
];
