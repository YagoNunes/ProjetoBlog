import './globals.css';
import Header from '../components/Header';

export const metadata = {
  title: 'Meu Blog Social',
  description: 'Blog estilo Instagram com Next.js',
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <Header />
        <main>{children}</main>
      </body>
    </html>
  );
}
