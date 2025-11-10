import './styles/globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'UpKept — Real People. Real Projects. Real Protection.',
  description: 'UpKept connects homeowners and contractors through secure escrow payments and verified professionals. Trusted, safe, and made for Canadians.',
  metadataBase: new URL('http://localhost:3000')
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-white">
        {children}
      </body>
    </html>
  );
}
