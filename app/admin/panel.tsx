'use client';
import {useState,useEffect,useRef,type DragEvent} from 'react';
import type {Photo,Project} from '@/data/portfolio';
import styles from './panel.module.css';
import {SizeMosaic,photoSize,type SizedPhoto} from '@/components/size-mosaic';
import {fileProblem,reorder,MAX_PENDING} from './editor-utils';
import {AppearanceEditor,HeroCropEditor} from './appearance-editor';
import {normalizeAppearance,appearanceVars,type Appearance,type HeroCrop,type HeroPhoto} from '@/data/appearance';

type Profile={name:string;role:string;location:string;email:string;instagram:string;instagramName:string;whatsapp:string;bio:string;portrait?:Photo|null};
type State={sha:string;appearanceSha:string;appearance:Appearance;profile:Profile;featured:Photo[];projects:Project[]};
type Upload={src:string;sha:string;preview:string;pending:boolean};
type Progress={done:number;total:number;name:string};
const labels={role:'Profissão',location:'Localização',email:'E-mail',instagram:'Instagram (URL completa)',instagramName:'Nome no Instagram',whatsapp:'WhatsApp (link completo)',bio:'Biografia'} as const;
const slugify=(s:string)=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const allPaths=(s:State)=>new Set([...s.featured,...s.projects.flatMap(p=>p.photos),...(s.profile.portrait?[s.profile.portrait]:[])].map(p=>p.src));
const errorText=(e:unknown)=>e instanceof Error?e.message:'Falha na operação.';
export default function Admin(){
  const [password,setPassword]=useState('');
  const [state,setState]=useState<State|null>(null);
  const [uploads,setUploads]=useState<Upload[]>([]);
  const [tab,setTab]=useState('featured');
  const [message,setMessage]=useState('');
  const [busy,setBusy]=useState(false);
  const [dirty,setDirty]=useState(false);
  const [newName,setNewName]=useState('');
  const [preview,setPreview]=useState(false);
  const [progress,setProgress]=useState<Progress|null>(null);
  const [failures,setFailures]=useState<string[]>([]);
  const [dragIndex,setDragIndex]=useState<number|null>(null);
  const [dropIndex,setDropIndex]=useState<number|null>(null);
  const [fileHover,setFileHover]=useState(false);
  const lock=useRef(false);
  const dragFrom=useRef<number|null>(null);
  const urls=useRef(new Set<string>());
  useEffect(()=>()=>{for(const url of urls.current)URL.revokeObjectURL(url);urls.current.clear()},[]);
  useEffect(()=>{if(!dirty&&!busy)return;const warn=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=''};window.addEventListener('beforeunload',warn);return()=>window.removeEventListener('beforeunload',warn)},[dirty,busy]);
  async function api(method:string,body?:FormData|string){
    const r=await fetch('/api/admin',{method,headers:{Authorization:'Bearer '+password,...(typeof body==='string'?{'Content-Type':'application/json'}:{})},body,cache:'no-store'});
    const data=await r.json().catch(()=>({error:'Resposta inválida do servidor. Confira a Vercel.'}));
    if(!r.ok)throw Error(data.error||'Falha na operação.');return data;
  }
  async function run(fn:()=>Promise<void>){if(lock.current)return;lock.current=true;setBusy(true);setMessage('');setFailures([]);try{await fn()}catch(e){setMessage(errorText(e))}finally{lock.current=false;setBusy(false);setProgress(null)}}
  function change(next:State){setState(next);setDirty(true)}
  const project=state?.projects.find(p=>p.slug===tab);
  const photos=tab==='featured'?state?.featured||[]:tab==='profile'?(state?.profile.portrait?[state.profile.portrait]:[]):project?.photos||[];
  const activePaths=state?allPaths(state):new Set<string>();
  const pendingCount=uploads.filter(u=>u.pending&&activePaths.has(u.src)).length;
  const photoUrl=(p:Photo)=>uploads.find(u=>u.src===p.src)?.preview||p.src;
  function selectTab(next:string){if(lock.current)return;setTab(next);setPreview(false);setFailures([]);setMessage('');resetDrag()}
  function withPhotos(s:State,dest:string,next:Photo[]):State{
    if(dest==='featured')return {...s,featured:next};
    if(dest==='profile')return {...s,profile:{...s.profile,portrait:next[0]||null}};
    return {...s,projects:s.projects.map(p=>p.slug===dest?{...p,photos:next}:p)};
  }
  function replacePhotos(next:Photo[]){if(state)change(withPhotos(state,tab,next))}
  function move(from:number,to:number){if(lock.current||from===to||to<0||to>=photos.length)return;replacePhotos(reorder(photos,from,to));setMessage('Ordem atualizada no rascunho.')}
  function resetDrag(){dragFrom.current=null;setDragIndex(null);setDropIndex(null)}
  function startDrag(e:DragEvent<HTMLButtonElement>,i:number){if(lock.current||tab==='profile'){e.preventDefault();return}dragFrom.current=i;setDragIndex(i);e.dataTransfer.effectAllowed='move';e.dataTransfer.setData('text/plain',String(i));const card=e.currentTarget.closest('article');if(card)e.dataTransfer.setDragImage(card,20,20)}
  function overCard(e:DragEvent<HTMLElement>,i:number){if(dragFrom.current===null||lock.current)return;e.preventDefault();e.dataTransfer.dropEffect='move';setDropIndex(i)}
  function dropCard(e:DragEvent<HTMLElement>,i:number){if(dragFrom.current===null)return;e.preventDefault();const from=dragFrom.current;resetDrag();move(from,i)}
  async function add(selected:File[]){
    if(!state||!selected.length||lock.current)return;
    const files=tab==='profile'?selected.slice(0,1):selected;
    const target=tab;
    await run(async()=>{
      let nextState=state;
      const next=[...photos];
      let accepted=0;
      const failed:string[]=[];
      const waiting=new Set(uploads.filter(u=>u.pending).map(u=>u.src));
      let done=0;
      for(const file of files){
        setProgress({done,total:files.length,name:file.name});
        const problem=fileProblem(file);
        const used=allPaths(nextState);
        const count=[...waiting].filter(src=>used.has(src)).length;
        const reason=problem||(count>=MAX_PENDING?'limite de 100 fotos pendentes; publique antes de enviar mais':null)||(target!=='profile'&&next.length>=1000?'limite de 1000 fotos na galeria':null);
        if(reason){failed.push(file.name+': '+reason);done++;continue}
        let url='';
        try{
          url=URL.createObjectURL(file);
          const image=new window.Image();image.src=url;await image.decode();
          if(!image.naturalWidth||!image.naturalHeight||image.naturalWidth>100000||image.naturalHeight>100000)throw Error('dimensões inválidas');
          const f=new FormData();f.append('file',file);
          const result=await api('POST',f);
          if(typeof result.src!=='string'||typeof result.sha!=='string')throw Error('Resposta de upload inválida.');
          urls.current.add(url);waiting.add(result.src);
          setUploads(old=>[...old,{src:result.src,sha:result.sha,preview:url,pending:true}]);
          const photo:Photo={src:result.src,alt:file.name.replace(/\.[^.]+$/,'').slice(0,500),width:image.naturalWidth,height:image.naturalHeight};
          if(target==='profile')next.splice(0,next.length,photo);else next.push(photo);
          nextState=withPhotos(nextState,target,[...next]);change(nextState);accepted++;
        }catch(e){if(url&&!urls.current.has(url))URL.revokeObjectURL(url);failed.push(file.name+': '+errorText(e))}
        done++;
      }
      setProgress({done:files.length,total:files.length,name:''});setFailures(failed);
      setMessage(`${accepted} de ${files.length} foto(s) adicionada(s) ao rascunho.${failed.length?' '+failed.length+' não enviada(s); veja os motivos abaixo.':''}${accepted?' Clique em Salvar e publicar.':''}`);
    });
  }
  function addCategory(){if(!state||lock.current)return;const title=newName.trim();const slug=slugify(title);if(!slug||slug==='vida-real'||['appearance','featured','profile'].includes(slug)||state.projects.some(p=>p.slug===slug||p.category.toLowerCase()===title.toLowerCase())){setMessage('Escolha outro nome de categoria.');return}change({...state,projects:[...state.projects,{slug,title,category:title,photos:[]}]});selectTab(slug);setNewName('')}
  function transfer(p:Photo,i:number,dest:string,remove:boolean){if(!state||!dest||lock.current)return;const destination=dest==='featured'?state.featured:state.projects.find(x=>x.slug===dest)?.photos;if(!destination)return;if(destination.length>=1000&&!destination.some(x=>x.src===p.src)){setMessage('A galeria de destino atingiu o limite de 1000 fotografias.');return}let next=withPhotos(state,dest,destination.some(x=>x.src===p.src)?destination:[...destination,p]);if(remove)next=withPhotos(next,tab,photos.filter((_,j)=>j!==i));change(next);setMessage(remove?'Fotografia movida no rascunho.':'Fotografia copiada no rascunho.')}
  async function save(){if(!state||lock.current)return;await run(async()=>{const used=allPaths(state);const pending=uploads.filter(u=>u.pending&&used.has(u.src));const result=await api('PUT',JSON.stringify({...state,uploads:pending.map(({src,sha})=>({src,sha}))}));if(typeof result.sha!=='string')throw Error('O servidor não confirmou a publicação.');setState({...state,sha:result.sha,appearanceSha:result.appearanceSha});setUploads(old=>old.filter(u=>{if(used.has(u.src))return true;URL.revokeObjectURL(u.preview);urls.current.delete(u.preview);return false}).map(u=>({...u,pending:false})));setDirty(false);setMessage('Alterações enviadas ao GitHub. Confira o status Ready na Vercel antes de abrir a versão pública.')})}
  function logout(){if(lock.current||dirty&&!window.confirm('Descartar alterações não publicadas?'))return;for(const url of urls.current)URL.revokeObjectURL(url);urls.current.clear();setUploads([]);setState(null);setPassword('');setDirty(false);setMessage('');setFailures([]);setPreview(false);resetDrag()}
  return <section className={styles.shell} aria-busy={busy}>
    <header className={styles.top}><div><small>SL. / ÁREA ADMINISTRATIVA</small><h1>Seu portfólio.</h1></div>{state&&<button disabled={busy} onClick={logout}>Sair</button>}</header>
    {!state?<form className={styles.login} onSubmit={e=>{e.preventDefault();void run(async()=>{const data=await api('GET');setState({...data,appearance:normalizeAppearance(data.appearance)});setTab('featured');setMessage('')})}}><h2>Acesso privado</h2><label>Senha do painel<input type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} required disabled={busy}/></label><button disabled={busy} type="submit">{busy?'Entrando…':'Entrar'}</button></form>:<>
      <div className={styles.actions}><span>{dirty?'Alterações não publicadas':'Sem alterações pendentes'}{pendingCount>0&&` · ${pendingCount} nova(s) foto(s)`}</span><button disabled={busy||!dirty} onClick={()=>void save()}> {busy?'Processando…':'Salvar e publicar'}</button></div>
      <div className={styles.layout}>
        <aside className={styles.sidebar}><button disabled={busy} aria-pressed={tab==='featured'} onClick={()=>selectTab('featured')}>Fotos de abertura ({state.featured.length})</button><button disabled={busy} aria-pressed={tab==='profile'} onClick={()=>selectTab('profile')}>Perfil e contatos</button><button disabled={busy} aria-pressed={tab==='appearance'} onClick={()=>selectTab('appearance')}>Aparência do site</button><h3>Categorias</h3>{state.projects.map(p=><button disabled={busy} key={p.slug} aria-pressed={tab===p.slug} onClick={()=>selectTab(p.slug)}>{p.title||p.category} ({p.photos.length})</button>)}<form onSubmit={e=>{e.preventDefault();addCategory()}}><label>Nova categoria<input value={newName} disabled={busy} onChange={e=>setNewName(e.target.value)} placeholder="Ex.: Retratos"/></label><button disabled={busy||!newName.trim()}>Criar categoria</button></form></aside>
        <section className={styles.content}>
          <h2>{tab==='featured'?'Fotos de abertura':tab==='profile'?'Perfil e contatos':tab==='appearance'?'Aparência do site':project?.title||project?.category}</h2>
          {tab==='profile'&&<div className={styles.fields}>{(Object.keys(labels) as (keyof typeof labels)[]).map(k=><label key={k}>{labels[k]}{k==='bio'?<textarea disabled={busy} rows={5} value={state.profile.bio} onChange={e=>change({...state,profile:{...state.profile,bio:e.target.value}})}/>:<input disabled={busy} value={state.profile[k]||''} onChange={e=>change({...state,profile:{...state.profile,[k]:e.target.value}})}/>}</label>)}<h3>Retrato profissional</h3></div>}
          {project&&<div className={styles.fields}><label>Nome da categoria<input disabled={busy} value={project.category} onChange={e=>change({...state,projects:state.projects.map(p=>p.slug===tab?{...p,title:e.target.value,category:e.target.value}:p)})}/></label><button disabled={busy} onClick={()=>{if(window.confirm('Remover esta categoria do site? Os arquivos originais permanecem no GitHub.')){change({...state,projects:state.projects.filter(p=>p.slug!==tab)});selectTab('featured')}}}>Remover categoria</button></div>}
          {tab==='appearance'?<AppearanceEditor value={state.appearance} disabled={busy} onChange={appearance=>change({...state,appearance})} photo={state.featured[0]} photoUrl={state.featured[0]?photoUrl(state.featured[0]):undefined}/>:<>
          <div className={styles.upload} data-hover={fileHover} onDragOver={e=>{if(!Array.from(e.dataTransfer.types).includes('Files'))return;e.preventDefault();e.dataTransfer.dropEffect=busy?'none':'copy';if(!busy)setFileHover(true)}} onDragLeave={e=>{if(!e.currentTarget.contains(e.relatedTarget as Node|null))setFileHover(false)}} onDrop={e=>{if(!Array.from(e.dataTransfer.types).includes('Files'))return;e.preventDefault();setFileHover(false);if(!busy)void add(Array.from(e.dataTransfer.files))}}>
            <strong>{tab==='profile'?'Adicionar retrato':'Adicionar várias fotografias'}</strong><p className={styles.note}>{tab==='profile'?'Selecione uma imagem.':'Arraste arquivos para cá ou selecione várias fotos de uma só vez.'}</p>
            <label>{tab==='profile'?'Escolher retrato':'Escolher arquivos'}<input type="file" accept="image/png,image/jpeg,image/webp,.png,.jpg,.jpeg,.webp" multiple={tab!=='profile'} disabled={busy} onChange={e=>{const files=Array.from(e.target.files||[]);e.target.value='';void add(files)}}/></label>
            <p className={styles.note}>PNG, JPG ou WebP · até 3 MB por imagem · até 100 novas fotos por publicação · sem alterar os originais.</p>
            {progress&&<div role="status" className={styles.progress}><progress max={progress.total} value={progress.done}/><span>{progress.done} de {progress.total} processadas{progress.name?' · '+progress.name:''}</span></div>}
          </div>
          {failures.length>0&&<details open className={styles.failures}><summary>{failures.length} arquivo(s) não adicionado(s)</summary><ul>{failures.map((f,i)=><li key={i}>{f}</li>)}</ul><p>As fotos enviadas com sucesso continuam no rascunho. Corrija ou selecione novamente apenas as que falharam.</p></details>}
          {project&&<div className={styles.preview}><button type="button" aria-expanded={preview} onClick={()=>setPreview(!preview)}>{preview?'Ocultar prévia do mosaico':'Ver prévia do mosaico'}</button><p className={styles.note}>Escolha a largura de cada imagem. A prévia acompanha a ordem e as proporções; a quantidade de colunas depende da tela.</p>{preview&&<div style={appearanceVars(state.appearance)}><SizeMosaic photos={photos} render={p=><img src={photoUrl(p)} alt={p.alt} style={{width:'100%',height:'auto',display:'block'}}/>}/></div>}</div>}
          {tab!=='profile'&&<p className={styles.note}>Arraste pelo botão “Arrastar” para reorganizar no computador. No celular ou teclado, use as setas ↑ e ↓ ou escolha a posição. A primeira foto é a capa da categoria ou a primeira da abertura.</p>}
          <div className={styles.grid}>{photos.map((p,i)=><article key={p.src+'-'+photos.slice(0,i).filter(x=>x.src===p.src).length} data-dragging={dragIndex===i} data-drop={dropIndex===i&&dragIndex!==i} onDragOver={e=>overCard(e,i)} onDrop={e=>dropCard(e,i)}>
            <div className={styles.cardTop}><span>{String(i+1).padStart(2,'0')} / {photos.length}</span>{tab!=='profile'&&<button className={styles.handle} type="button" disabled={busy} draggable={!busy} onDragStart={e=>startDrag(e,i)} onDragEnd={resetDrag} aria-label={`Arrastar foto ${i+1}; use as setas ou posição para mover sem arrastar`}>⠿ Arrastar</button>}</div>
            <img draggable={false} src={photoUrl(p)} alt={p.alt}/>
            <label>Descrição<input disabled={busy} value={p.alt} maxLength={500} onChange={e=>replacePhotos(photos.map((x,j)=>i===j?{...x,alt:e.target.value}:x))}/></label>
            {tab==='featured'&&<HeroCropEditor photo={p} src={photoUrl(p)} background={state.appearance.header} disabled={busy} onChange={(heroCrop:HeroCrop)=>replacePhotos(photos.map((x,j):Photo&HeroPhoto=>j===i?{...x,heroCrop}:x))}/>}
            {project&&<label>Tamanho no mosaico<select disabled={busy} value={photoSize(p)} onChange={e=>{const displaySize=e.target.value;replacePhotos(photos.map((x,j):SizedPhoto=>i===j?{...x,displaySize}:x))}}><option value="normal">Padrão — 1 coluna</option><option value="large">Destaque — 2 colunas</option><option value="full">Largura total</option></select></label>}
            <div className={styles.buttons}>{tab!=='profile'&&<><button disabled={busy||i===0} onClick={()=>move(i,i-1)} aria-label={`Mover foto ${i+1} para antes`}>↑</button><button disabled={busy||i===photos.length-1} onClick={()=>move(i,i+1)} aria-label={`Mover foto ${i+1} para depois`}>↓</button><button disabled={busy||i===0} onClick={()=>move(i,0)}>{tab==='featured'?'Primeira':'Capa'}</button></>}<button disabled={busy} onClick={()=>replacePhotos(photos.filter((_,j)=>j!==i))}>Remover</button></div>
            {tab!=='profile'&&<><label>Posição<select disabled={busy} value={i} onChange={e=>move(i,Number(e.target.value))}>{photos.map((_,j)=><option value={j} key={j}>{j+1}</option>)}</select></label>
            <label>Copiar ou mover para outra galeria<select disabled={busy} value="" onChange={e=>{const [action,dest]=e.target.value.split(':');if(dest)transfer(p,i,dest,action==='move')}}><option value="">Escolher…</option>{(['copy','move'] as const).map(action=><optgroup label={action==='copy'?'Copiar':'Mover'} key={action}>{tab!=='featured'&&<option value={action+':featured'}>Abertura</option>}{state.projects.filter(x=>x.slug!==tab).map(x=><option key={x.slug} value={action+':'+x.slug}>{x.category}</option>)}</optgroup>)}</select></label></>}
          </article>)}</div>
          {!photos.length&&<p className={styles.note}>Nenhuma fotografia nesta seção. Adicione seus arquivos acima.</p>}
          </>}
        </section>
      </div>
    </>}
    {message&&<p role="status" className={styles.status}>{message}</p>}
  </section>
}
