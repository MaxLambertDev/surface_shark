'use client';
import {useEffect} from 'react';
export default function Motion(){
 useEffect(()=>{
  if(!('IntersectionObserver' in window)||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const targets=document.querySelectorAll('.section > h2, .section > .eyebrow, .services .service');
  const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('revealed');observer.unobserve(entry.target)}}),{threshold:0.12});
  targets.forEach(el=>{const rect=el.getBoundingClientRect();if(rect.top>window.innerHeight){el.classList.add('reveal');observer.observe(el)}});
  return()=>observer.disconnect();
 },[]);
 return null;
}
