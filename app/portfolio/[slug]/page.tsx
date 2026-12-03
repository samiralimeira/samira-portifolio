import {categories} from '@/data/categories';
import {projects} from '@/data/portfolio';
import {Gallery} from '@/components/site';
import {notFound} from 'next/navigation';
import Link from 'next/link';
const find = (slug:string) => categories.find(p=>p.slug===slug) || projects.find(p=>p.slug===slug);
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=find(slug);return {title:p?.title||p?.category||'Portfólio',description:p?.description};}
export default async function Page({params}:{params:Promise<{slug:string}>}){const {slug}=await params;const p=find(slug);if(!p)notFound();const i=categories.findIndex(c=>c.slug===slug);const next=categories[(i+1)%categories.length];return <article className="section inner"><Link href="/portfolio">← Portfólio</Link><p className="eyebrow mt-6">ACERVO / {p.photos.length} FOTOGRAFIAS</p><h1>{p.title||p.category}</h1>{p.description&&<p className="mb-8">{p.description}</p>}<Gallery photos={p.photos}/>{next&&next.slug!==slug&&<Link className="next-project" href={'/portfolio/'+next.slug}>Próxima categoria ↗<h2>{next.title}</h2></Link>}</article>}
