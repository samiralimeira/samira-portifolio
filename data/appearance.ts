import type {CSSProperties} from 'react';
export const fontOptions={georgia:'Georgia, "Times New Roman", serif',times:'"Times New Roman", Times, serif',arial:'Arial, Helvetica, sans-serif',verdana:'Verdana, Geneva, sans-serif',trebuchet:'"Trebuchet MS", Arial, sans-serif',mono:'"Courier New", Courier, monospace'} as const;
export const fontLabels={georgia:'Georgia — editorial',times:'Times — clássica',arial:'Arial — minimalista',verdana:'Verdana — moderna',trebuchet:'Trebuchet — contemporânea',mono:'Courier — monoespaçada'} as const;
export type Appearance={paper:string;ink:string;header:string;headerText:string;headingFont:keyof typeof fontOptions;bodyFont:keyof typeof fontOptions;titleScale:number;heroScale:number;bodySize:number;gap:number;columns:number;spacing:number;heroLayout:'editorial'|'centered'|'split'};
export const defaults:Appearance={paper:'#F5F4F0',ink:'#101010',header:'#101010',headerText:'#F5F4F0',headingFont:'georgia',bodyFont:'arial',titleScale:100,heroScale:100,bodySize:15,gap:16,columns:4,spacing:100,heroLayout:'editorial'};
const color=(x:unknown,fallback:string)=>typeof x==='string'&&/^#[0-9a-f]{6}$/i.test(x)?x:fallback;
const num=(x:unknown,min:number,max:number,fallback:number)=>typeof x==='number'&&Number.isInteger(x)&&x>=min&&x<=max?x:fallback;
const font=(x:unknown,fallback:keyof typeof fontOptions)=>typeof x==='string'&&Object.prototype.hasOwnProperty.call(fontOptions,x)?x as keyof typeof fontOptions:fallback;
export function normalizeAppearance(value:unknown):Appearance{
 const v=(value&&typeof value==='object'?value:{}) as Record<string,unknown>;
 return {paper:color(v.paper,defaults.paper),ink:color(v.ink,defaults.ink),header:color(v.header,defaults.header),headerText:color(v.headerText,defaults.headerText),headingFont:font(v.headingFont,defaults.headingFont),bodyFont:font(v.bodyFont,defaults.bodyFont),titleScale:num(v.titleScale,65,140,100),heroScale:num(v.heroScale,60,120,100),bodySize:num(v.bodySize,12,22,15),gap:num(v.gap,4,40,16),columns:num(v.columns,2,5,4),spacing:num(v.spacing,60,150,100),heroLayout:v.heroLayout==='centered'||v.heroLayout==='split'?v.heroLayout:'editorial'};
}
export function appearanceVars(a:Appearance):CSSProperties{return {'--ink':a.ink,'--paper':a.paper,'--site-dark':a.header,'--site-light':a.headerText,'--heading-font':fontOptions[a.headingFont],'--body-font':fontOptions[a.bodyFont],'--title-scale':a.titleScale/100,'--hero-scale':a.heroScale/100,'--body-size':`${a.bodySize}px`,'--mosaic-gap':`${a.gap}px`,'--mosaic-cols':a.columns,'--mosaic-tablet-cols':Math.min(a.columns,3),'--section-scale':a.spacing/100} as CSSProperties;}
export function contrast(a:string,b:string){const lum=(s:string)=>{const v=s.slice(1).match(/../g)!.map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*v[0]+.7152*v[1]+.0722*v[2]};const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05);}

export type HeroCrop={fit:'contain'|'cover';x:number;y:number;zoom:number};
export type HeroPhoto={heroCrop?:HeroCrop};
export function heroCrop(value:unknown):HeroCrop{
 const v=(value&&typeof value==='object'?value:{}) as Record<string,unknown>;
 return {fit:v.fit==='cover'?'cover':'contain',x:num(v.x,0,100,50),y:num(v.y,0,100,50),zoom:num(v.zoom,100,180,100)};
}
export function heroImageStyle(value:unknown):CSSProperties{const c=heroCrop(value);return {width:'100%',height:'100%',display:'block',objectFit:c.fit,objectPosition:`${c.x}% ${c.y}%`,transform:`scale(${c.zoom/100})`,transformOrigin:`${c.x}% ${c.y}%`};}
