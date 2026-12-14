
import {
  Oswald,
  Bebas_Neue,
  Anton,
  Barlow_Condensed,
  Londrina_Outline,
  Poppins
} from "next/font/google";

import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const bebas = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: "400",
});

const anton = Anton({
  variable: "--font-anton",
  subsets: ["latin"],
  weight: "400",
});

const londrina = Londrina_Outline({
  variable: "--font-londrina",
  subsets: ["latin"],
  weight: "400",
});

const barlow = Barlow_Condensed({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["100","200","300","400", "500", "600", "700"],
});


export const metadata = {
  title: "Raja Fitness Studio | Unisex Gym",
  description:
    "Discover Raja Fitness Studio, your fitness destination in Chennai.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`
        ${bebas.variable}
        ${oswald.className}
        ${anton.variable}
        ${londrina.variable}
        ${barlow.variable}
        h-full antialiased
      `}
    >
      <body className="min-h-full flex flex-col">
        <Navbar/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
