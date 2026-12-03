import type {Metadata} from 'next';
import Admin from './panel';
export const metadata:Metadata={title:'Administração',robots:{index:false,follow:false}};
export default function Page(){return <Admin/>;}
