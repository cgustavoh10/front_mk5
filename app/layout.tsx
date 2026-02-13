import type { Metadata } from "next";
import "./globals.css";
import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";
import styles from "@/components/layout/layout.module.css";

export const metadata: Metadata = {
  title: "MK5 - WhatsApp Delivery",
  description: "Gestion de codigos promocionales enviados por WhatsApp",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>
        <div className={styles.container}>
          <Sidebar />
          <div className={styles.main}>
            <Header />
            <main className={styles.content}>{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
