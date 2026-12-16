import { HomePage } from "@/components/home/home-page";
import type { Metadata } from "next";
import "./home.css";

const title = "NexFlow Labs | Desarrollo web, apps, IA y soporte en Mosquera";
const description =
  "Sitios web, aplicaciones, soluciones con IA y soporte técnico para pymes y empresas, desde Mosquera, Cundinamarca. Creadores de Alfred, la carta QR para restaurantes.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/" },
  twitter: { title, description },
};

export default function Page() {
  return <HomePage />;
}
