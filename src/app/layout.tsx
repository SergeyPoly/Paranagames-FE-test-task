import './globals.css';
import { Signika } from 'next/font/google';

const signika = Signika({
  subsets: ['latin'],
  variable: '--font-signika'
})

export default function RootLayout({
                                     children,
                                   }: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${signika.variable} font-sans`}>
    <body>{children}</body>
    </html>
  );
}
