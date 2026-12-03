'use client';
import type {Photo} from '@/data/portfolio';
import {defaults,fontLabels,fontOptions,contrast,heroCrop,heroImageStyle,type Appearance,type HeroCrop,type HeroPhoto} from '@/data/appearance';
import styles from './panel.module.css';

export function HeroCropEditor({photo,src,background,disabled,onChange}:{photo:Photo;src:string;background:string;disabled:boolean;onChange:(crop:HeroCrop)=>void}){
 const c=heroCrop((photo as HeroPhoto).heroCrop);
 const update=(patch:Partial<HeroCrop>)=>onChange({...c,...patch});
 return <details className={styles.cropEditor}><summary>Enquadramento 1920 × 1080</summary>
   <div className={styles.cropFrame} style={{background}}><img src={src} alt={photo.alt} style={heroImageStyle(c)}/></div>
   <label>Ajuste da imagem<select disabled={disabled} value={c.fit} onChange={e=>update({fit:e.target.value==='cover'?'cover':'contain'})}><option value="contain">Imagem inteira (sem corte a 100%)</option><option value="cover">Preencher quadro (com corte)</option></select></label>
   <label>Horizontal: {c.x}%<input type="range" min={0} max={100} value={c.x} disabled={disabled} onChange={e=>update({x:Number(e.target.value)})}/></label>
   <label>Vertical: {c.y}%<input type="range" min={0} max={100} value={c.y} disabled={disabled} onChange={e=>update({y:Number(e.target.value)})}/></label>
   <label>Aproximação: {c.zoom}%<input type="range" min={100} max={180} value={c.zoom} disabled={disabled} onChange={e=>update({zoom:Number(e.target.value)})}/></label>
   <p className={styles.note}>A aproximação pode cortar a imagem. O original não muda. A posição tem efeito quando há espaço ou corte disponível.</p>
   <button type="button" disabled={disabled} onClick={()=>onChange(heroCrop(null))}>Restaurar enquadramento</button>
 </details>;
}
const colorFields=[['paper','Fundo das páginas'],['ink','Texto das páginas'],['header','Fundo do menu e abertura'],['headerText','Texto do menu e abertura']] as const;
const numericFields=[['titleScale','Tamanho dos títulos',65,140,'%'],['heroScale','Tamanho do nome na abertura',60,120,'%'],['bodySize','Tamanho dos textos',12,22,' px'],['gap','Espaçamento entre fotos',4,40,' px'],['columns','Colunas do mosaico (desktop)',2,5,''],['spacing','Espaçamento das seções',60,150,'%']] as const;
export function AppearanceEditor({value:a,disabled,onChange,photo,photoUrl}:{value:Appearance;disabled:boolean;onChange:(a:Appearance)=>void;photo?:Photo;photoUrl?:string}){
 const set=<K extends keyof Appearance>(key:K,value:Appearance[K])=>onChange({...a,[key]:value});
 return <div className={styles.appearance}>
 <p className={styles.note}>Personalize a identidade visual. A prévia abaixo é ilustrativa; a versão pública se adapta ao tamanho da tela.</p>
 <div className={styles.appearanceControls}>
 <fieldset><legend>Cores</legend>{colorFields.map(([k,label])=><label key={k}>{label}<span className={styles.colorRow}><input type="color" value={a[k]} disabled={disabled} onChange={e=>set(k,e.target.value)}/><span>{a[k].toUpperCase()}</span></span></label>)}
 {(contrast(a.paper,a.ink)<4.5||contrast(a.header,a.headerText)<4.5)&&<p role="status" className={styles.contrast}>Contraste baixo. Escolha cores de fundo e texto com maior diferença para facilitar a leitura.</p>}</fieldset>
 <fieldset><legend>Tipografia</legend>{(['headingFont','bodyFont'] as const).map(k=><label key={k}>{k==='headingFont'?'Fonte dos títulos':'Fonte dos textos'}<select value={a[k]} disabled={disabled} onChange={e=>set(k,e.target.value as Appearance[typeof k])}>{Object.entries(fontLabels).map(([v,l])=><option key={v} value={v}>{l}</option>)}</select></label>)}</fieldset>
 <fieldset><legend>Tamanhos e espaçamentos</legend>{numericFields.map(([k,label,min,max,unit])=><label key={k}>{label}: {a[k]}{unit}<input type="range" min={min} max={max} value={a[k]} disabled={disabled} onChange={e=>set(k,Number(e.target.value))}/></label>)}</fieldset>
 <fieldset><legend>Layout inicial</legend><label>Composição<select value={a.heroLayout} disabled={disabled} onChange={e=>set('heroLayout',e.target.value as Appearance['heroLayout'])}><option value="editorial">Editorial — nome sobre a foto</option><option value="centered">Centralizado — foto e nome em sequência</option><option value="split">Dividido — nome e foto lado a lado</option></select></label><button type="button" disabled={disabled} onClick={()=>{if(window.confirm('Restaurar as cores, fontes e layout padrão?'))onChange({...defaults})}}>Restaurar aparência padrão</button></fieldset>
 </div>
 <h3>Prévia da aparência</h3>
 <div className={styles.appearancePreview} style={{background:a.paper,color:a.ink,fontFamily:fontOptions[a.bodyFont],fontSize:a.bodySize}}>
  <div style={{background:a.header,color:a.headerText,padding:'12px 16px',display:'flex',justifyContent:'space-between',alignItems:'center'}}><span style={{fontFamily:fontOptions[a.headingFont],fontSize:24}}>SL.</span><span style={{fontSize:10}}>PORTFÓLIO · SOBRE · CONTATO</span></div>
  <div className={styles.miniHero} data-layout={a.heroLayout} style={{background:a.header,color:a.headerText}}>
    <div className={styles.miniPhoto}>{photo&&photoUrl?<img src={photoUrl} alt={photo.alt} style={heroImageStyle((photo as HeroPhoto).heroCrop)}/>:<div style={{height:'100%',background:'#777'}}/>}</div>
    <div className={styles.miniTitle}><span style={{fontSize:10}}>PORTFÓLIO / FOTOGRAFIA</span><div style={{fontFamily:fontOptions[a.headingFont],fontSize:`clamp(18px, ${a.heroScale*.055}vw, ${a.heroScale*.48}px)`,lineHeight:.95,letterSpacing:'-.055em'}}>SAMIRA<br/>LIMEIRA.</div><small>Fotógrafa &amp; Fotojornalista</small></div>
  </div>
  <div style={{padding:`${a.spacing*.25}px 18px`}}><small>01 / PORTFÓLIO</small><div style={{fontFamily:fontOptions[a.headingFont],fontSize:a.titleScale*.32}}>Narrativas visuais.</div><div style={{display:'grid',gridTemplateColumns:`repeat(${a.columns},minmax(0,1fr))`,gap:a.gap/2,marginTop:14}}>{Array.from({length:a.columns*2},(_,i)=><div key={i} style={{background:a.ink,opacity:.18+i%3*.12,aspectRatio:i%2?'3/4':'4/3'}}/>)}</div></div>
 </div>
 </div>;
}
