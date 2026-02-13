"use client";

import { usePathname } from "next/navigation";
import styles from "./layout.module.css";

const pageTitles: Record<string, string> = {
  "/analisis": "Dashboard de Analisis",
  "/codigos": "Codigos Promocionales",
  "/servicio/whatsapp": "Servicio WhatsApp",
  "/admin": "Administracion",
};

export function Header() {
  const pathname = usePathname();

  let title = pageTitles[pathname];
  if (!title && pathname.startsWith("/codigos/")) {
    title = "Detalle de Codigo";
  }
  title = title || "MK5";

  return (
    <header className={styles.header}>
      <h1 className={styles.headerTitle}>{title}</h1>
      <div className={styles.headerRight}>
        <span className={styles.headerBadge}>Mock Mode</span>
        <div className={styles.headerAvatar}>CM</div>
      </div>
    </header>
  );
}
