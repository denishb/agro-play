import type { Metadata } from 'next';
import './globals.css';
export const metadata: Metadata = { title: 'AgroCapacita | Tecnologia que transforma o campo', description: 'Aprenda tecnologia aplicada ao agronegócio.' };
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) { return <html lang="pt-BR"><body>{children}</body></html>; }
