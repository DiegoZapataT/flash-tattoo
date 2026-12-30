import type { Metadata } from "next";
import { Bowlby_One, Work_Sans } from "next/font/google";
import "./globals.css";

const workSans = Work_Sans({
  variable: "--font-work-sans",
  subsets: ["latin"],
});

const bowlby = Bowlby_One({
  variable: "--font-bowlby",
  subsets: ["latin"],
  weight: "400",
});

export const metadata: Metadata = {
  title: "Flash | Diseños de tatuaje",
  description: "Elige un diseño de la lámina o cuéntanos el tuyo.",
};

// Aplica el tema guardado antes de mostrar la página, para que no parpadee
const aplicarTema = `
try {
  if (localStorage.getItem("tema") === "oscuro") {
    document.documentElement.dataset.tema = "oscuro";
  }
} catch {}
`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="es"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
      className={`${workSans.variable} ${bowlby.variable}`}
    >
      <body className="font-sans text-[17px] antialiased">
        <script dangerouslySetInnerHTML={{ __html: aplicarTema }} />
        {children}
      </body>
    </html>
  );
}