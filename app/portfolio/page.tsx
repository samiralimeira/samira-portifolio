import Link from 'next/link';
import {Gallery} from '@/components/site';
import {categories} from '@/data/categories';
export const metadata={title:'Portfólio'};
export default function Page(){return <section className="section inner"><p className="eyebrow">01 / ACERVO</p><h1>Portfólio.</h1><nav className="filters" aria-label="Categorias fotográficas">{categories.map(c=><Link key={c.slug} href={'/portfolio/'+c.slug} className="border border-neutral-400 px-4 py-2 hover:bg-neutral-200">{c.title}</Link>)}</nav>{categories.map(c=><section key={c.slug} className="mb-16"><div className="section-heading"><h2>{c.title}</h2><Link href={'/portfolio/'+c.slug}>Ver galeria ↗</Link></div><Gallery photos={c.photos}/></section>)}</section>}
