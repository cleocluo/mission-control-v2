import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Cluo Mission Control',
  description: 'AI-driven operational dashboard for Cluo.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inter.className} bg-gray-900 text-gray-100 flex`}>
        <nav className="w-64 bg-gray-800 p-4 border-r border-gray-700 h-screen">
          <h1 className="text-2xl font-bold mb-8">Cluo Control</h1>
          <ul>
            <li className="mb-4">
              <Link href="/" className="hover:text-cyan-400">
                Team & Mission
              </Link>
            </li>
            <li className="mb-4">
              <Link href="/tasks" className="hover:text-cyan-400">
                Task Board
              </Link>
            </li>
          </ul>
        </nav>
        <main className="flex-1 p-8">{children}</main>
      </body>
    </html>
  );
}
