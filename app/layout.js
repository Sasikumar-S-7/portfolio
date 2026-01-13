import "./globals.css";

export const metadata = {
  title: "Sasikumar S | Full Stack Developer",
  description: "Portfolio of Full Stack Developer Sasikumar S",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="bg-bg text-white">{children}</body>
    </html>
  );
}
