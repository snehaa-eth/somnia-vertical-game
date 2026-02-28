import "./globals.css";

export const metadata = {
  title: "Vertical Platformer",
  description: "A vertical platformer game built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
