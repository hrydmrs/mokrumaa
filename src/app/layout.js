import "./globals.css";
import { Red_Hat_Text, Sonsie_One } from "next/font/google";

const redHatText = Red_Hat_Text({
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

const sonsieOne = Sonsie_One({
  subsets: ["latin"],
  weight: ["400"],
});

export const metadata = {
  title: "Mokruma Bakery",
  description: "Cookies, pastries, and coffee",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={redHatText.className}>{children}</body>
    </html>
  );
}
