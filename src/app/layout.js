import { Montserrat } from 'next/font/google'
import "./globals.css";

//Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

const montserrat = Montserrat({ subsets: ['latin'] })

export const metadata = {
  title: "Info Gain Consulting",
  description: "Official Site for Info Gain Consulting KE Solutions",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={montserrat.className}>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}
