import {PortfolioFilter} from '@/components/site';import {projects} from '@/data/portfolio';
export const metadata={title:'Portfólio'};
export default function Page(){return <section className="section inner"><p className="eyebrow">01 / ACERVO</p><h1>Portfólio.</h1><PortfolioFilter items={projects}/></section>}
