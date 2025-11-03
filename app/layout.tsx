import { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar/Navbar";
import { Merriweather, Poppins } from "next/font/google";

const merriweather = Merriweather({
  weight: ["400", "700"],
  subsets: ["latin"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});
const poppins = Poppins({
  weight: ["400", "600", "700"],
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "Parellada | Estudio Jurídico ",
  description:
    "Estudio jurídico en Parellada con abogados especializados. Asesoramiento legal integral para empresas y particulares.",
  keywords: [
    "abogados Mendoza",
    "estudio jurídico Mendoza",
    "derecho laboral",
    "derecho civil",
    "abogado penalista",
    "abogado comercial",
    "asesoramiento legal",
  ],
  authors: [{ name: "Estudio Jurídico Parellada" }],
  openGraph: {
    title: "Estudio Jurídico Parellada | Abogados Especializados",
    description:
      "Brindamos soluciones legales confiables en Mendoza. Defensa, asesoramiento y representación profesional en todas las áreas del derecho.",
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${merriweather.className} ${poppins.variable}`}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
