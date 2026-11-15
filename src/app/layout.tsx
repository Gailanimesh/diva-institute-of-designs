import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Anek_Latin, Anek_Malayalam } from "next/font/google";
import "./globals.css";
import "./motion.css";

const display = Bodoni_Moda({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const body = Anek_Latin({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const malayalam = Anek_Malayalam({
  subsets: ["malayalam"],
  variable: "--font-ml",
  display: "swap",
});

export const metadata: Metadata = {
  title: "DIVA Institute of Designs, Kodakara | Stitching, designing and drawing classes",
  description:
    "Stitching, fashion designing, embroidery, drawing and craft classes in Kodakara, Thrissur. Crash courses and regular batches, taught in the classroom.",
  openGraph: {
    title: "DIVA Institute of Designs, Kodakara",
    description:
      "Stitching, designing, embroidery, drawing and craft classes in Kodakara, Thrissur.",
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#f8ddd8",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${display.variable} ${body.variable} ${malayalam.variable}`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.add('js')",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
