import "./globals.css";
import { Geist, Geist_Mono } from "next/font/google";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { siteConfig } from "@/lib/siteConfig";
import { personSchema, websiteSchema } from "@/lib/schema";

const geistSans = Geist({ subsets: ["latin"], variable: "--font-geist-sans" });
const geistMono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono" });

export const metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} | ${siteConfig.role}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: `${siteConfig.name} is a ${siteConfig.role} and Computer Engineering student building full-stack web applications with the MERN stack.`,
  keywords: ["Hariom Gundale", "Full Stack Developer", "MERN Stack Developer", "React Developer", "Software Engineer Intern"],
  authors: [{ name: siteConfig.name, url: siteConfig.url }],
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }) {
  const jsonLd = [personSchema(), websiteSchema()];

  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <Navbar />
        {children}
        <ToastContainer position="top-right" autoClose={3000} theme="dark" hideProgressBar={false} newestOnTop closeOnClick pauseOnHover />
        <Footer />
      </body>
    </html>
  );
}