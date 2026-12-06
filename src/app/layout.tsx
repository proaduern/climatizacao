import type { Metadata } from 'next';
import { Lato } from 'next/font/google';
import './globals.css';
import PdfAutenticacaoInit from '@/components/PdfAutenticacaoInit';

const lato = Lato({
  subsets: ['latin'],
  weight: ['400', '700', '900'],
  variable: '--font-lato',
  display: 'swap',
});

export const metadata: Metadata = {
  title: 'SIG-CLIMA • Gestão de Climatização e Refrigeração | PROAD - UERN',
  description: 'Sistema integrado de gestão patrimonial térmica, ordens de serviço, orçamentos e fiscalização de contratos de climatização e refrigeração da UERN.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR" className={lato.variable}>
      <body className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans" style={{ fontFamily: 'var(--font-lato), Lato, sans-serif' }}>
        <PdfAutenticacaoInit modulo="CLIMATIZACAO_DOCUMENTO" />
        {children}
      </body>
    </html>
  );
}
