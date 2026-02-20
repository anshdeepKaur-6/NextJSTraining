import "./globals.css";
import Navbar from "@/components/navbar";

export const metadata = {
  title: "Customer Account System",
  description: "Banking Web App",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100 text-slate-900">
        <Navbar />
        {children}
      </body>
    </html>
  );
}
