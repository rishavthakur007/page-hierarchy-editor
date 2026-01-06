import "./globals.css";

export const metadata = {
  title: "Page Hierarchy Editor",
  description: "Visual tool for page hierarchy management",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}