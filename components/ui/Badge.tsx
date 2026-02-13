import { CodigoEstado, MensajeEstado, UsuarioEstado, SucursalEstado } from "@/lib/types";

type BadgeVariant = "green" | "yellow" | "blue" | "red" | "gray" | "purple";

const estadoCodigoVariant: Record<CodigoEstado, BadgeVariant> = {
  generado: "gray",
  enviado: "blue",
  entregado: "purple",
  canjeado: "green",
  expirado: "red",
};

const estadoMensajeVariant: Record<MensajeEstado, BadgeVariant> = {
  enviado: "blue",
  entregado: "purple",
  leido: "green",
  fallido: "red",
};

const variantClasses: Record<BadgeVariant, string> = {
  green: "bg-green-50 text-green-700 ring-green-600/20",
  yellow: "bg-yellow-50 text-yellow-700 ring-yellow-600/20",
  blue: "bg-blue-50 text-blue-700 ring-blue-600/20",
  red: "bg-red-50 text-red-700 ring-red-600/20",
  gray: "bg-gray-50 text-gray-700 ring-gray-600/20",
  purple: "bg-purple-50 text-purple-700 ring-purple-600/20",
};

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
}

export function Badge({ variant = "gray", children }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${variantClasses[variant]}`}
    >
      {children}
    </span>
  );
}

export function CodigoBadge({ estado }: { estado: CodigoEstado }) {
  return <Badge variant={estadoCodigoVariant[estado]}>{estado}</Badge>;
}

export function MensajeBadge({ estado }: { estado: MensajeEstado }) {
  return <Badge variant={estadoMensajeVariant[estado]}>{estado}</Badge>;
}

export function EstadoBadge({ estado }: { estado: UsuarioEstado | SucursalEstado }) {
  const variant = estado === "activo" || estado === "activa" ? "green" : "red";
  return <Badge variant={variant}>{estado}</Badge>;
}
