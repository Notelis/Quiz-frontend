import 'bootstrap/dist/css/bootstrap.css';
import './globals.css'; // Pastikan CSS global Next.js juga ada

export const metadata = {
  title: 'Galeri Wisata App',
  description: 'Next.js App Router Challenge Project',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}