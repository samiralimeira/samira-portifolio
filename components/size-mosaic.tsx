"use client";
import {useLayoutEffect,useRef,type ReactNode} from 'react';
import type {Photo} from '@/data/portfolio';
import styles from './mosaic.module.css';
export type DisplaySize = 'normal' | 'large' | 'full';
export type SizedPhoto = Photo & {displaySize?: string};
export function photoSize(photo: Photo): DisplaySize {
  const size=(photo as SizedPhoto).displaySize;
  return size==='large'||size==='full'?size:'normal';
}
export function SizeMosaic({photos,render}:{photos:Photo[];render:(photo:Photo,index:number)=>ReactNode}) {
  const grid=useRef<HTMLDivElement>(null);
  const custom=photos.some(p=>photoSize(p)!=='normal');
  useLayoutEffect(()=>{
    const el=grid.current;
    if(!el||!custom||typeof ResizeObserver==='undefined')return;
    const items=Array.from(el.children) as HTMLElement[];
    const inners=items.map(item=>item.firstElementChild as HTMLElement);
    let raf=0;
    const measure=()=>{
      const gap=parseFloat(getComputedStyle(el).columnGap)||0;
      for(let i=0;i<items.length;i++){
        const height=inners[i].getBoundingClientRect().height;
        items[i].style.gridRowEnd='span '+Math.max(1,Math.ceil((height+gap)/4));
      }
      el.dataset.measured='true';
    };
    const schedule=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(measure);};
    const observer=new ResizeObserver(schedule);
    inners.forEach(inner=>observer.observe(inner));
    measure();
    window.addEventListener('resize',schedule);
    return ()=>{observer.disconnect();cancelAnimationFrame(raf);window.removeEventListener('resize',schedule);delete el.dataset.measured;items.forEach(item=>item.style.removeProperty('grid-row-end'));};
  },[photos,custom]);
  if(!custom)return <div className={styles.mosaic}>{photos.map((p,i)=><div key={p.src+'-'+i}>{render(p,i)}</div>)}</div>;
  return <div ref={grid} className={styles.sizedMosaic}>{photos.map((p,i)=><div key={p.src+'-'+i} className={styles.sizedItem} data-size={photoSize(p)}><div>{render(p,i)}</div></div>)}</div>;
}
