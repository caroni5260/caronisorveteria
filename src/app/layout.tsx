import type { Metadata, Viewport } from 'next';
import { AppInstallProvider } from '@/components/install-app';
import './globals.css';

export const metadata: Metadata = {
  title: 'Operações | Cremoso',
  description: 'Estoque, reposição e conferência entre unidades.',
  robots: { index: false, follow: false },
  applicationName:'Cremoso · Operações',
  manifest:'/manifest.webmanifest',
  appleWebApp:{capable:true,statusBarStyle:'default',title:'Cremoso'},
  icons:{icon:[{url:'/icons/icon-192.png',sizes:'192x192',type:'image/png'},{url:'/icons/favicon-48.png',sizes:'48x48',type:'image/png'}],apple:[{url:'/icons/apple-touch-icon.png',sizes:'180x180',type:'image/png'}]},
};
export const viewport:Viewport={width:'device-width',initialScale:1,viewportFit:'cover',themeColor:'#10145e'};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="pt-BR"><body><AppInstallProvider>{children}</AppInstallProvider></body></html>;
}
