import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Dexter LinkTree',
  description: 'LinkTree para estudo de React + TailWind',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang='pt-BR'>
      <body>{children}</body>
    </html>
  );
}
