import type {Metadata} from 'next';
import {Header,Footer} from '@/components/site';
import './globals.css';
import './appearance.css';
import appearance from '@/data/appearance.json';
import {normalizeAppearance,appearanceVars} from '@/data/appearance';
const title='Samira Limeira | Fotógrafa e Fotojornalista';
const description='Portfólio de Samira Limeira, fotógrafa e fotojornalista pernambucana. Fotografia, narrativas visuais e projetos autorais.';
export const metadata:Metadata={title:{default:title,template:'%s | Samira Limeira'},description,openGraph:{title,description,locale:'pt_BR',type:'website',...(process.env.SITE_URL?{url:process.env.SITE_URL}: {})},...(process.env.SITE_URL?{metadataBase:new URL(process.env.SITE_URL)}:{})};
export default function Layout({children}:{children:React.ReactNode}){const a=normalizeAppearance(appearance);return <html lang="pt-BR"><body style={appearanceVars(a)} data-hero-layout={a.heroLayout}><a className="skip" href="#main">Pular para conteúdo</a><Header/><main id="main">{children}</main><Footer/></body></html>}
