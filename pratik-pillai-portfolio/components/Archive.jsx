'use client';
import {useRef,useEffect,useState} from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import data from '../content/portfolio.json';
const Sphere = dynamic(() => import('./Sphere'), {ssr:false});
export default function Archive(){
  const [category,setCategory]=useState('All');
  const [index,setIndex]=useState(0);
  const [playing,setPlaying]=useState(false);
  const [error,setError]=useState(false);
  const ref=useRef(null);
  const visible=data.films.filter(f=>category==='All'||f.category===category);
  const featured=visible.filter(f=>f.featured);
  const playlist=category==='All' && featured.length ? featured : visible;
  const film=playlist[index] || playlist[0];
  useEffect(()=>setPlaying(!matchMedia('(prefers-reduced-motion: reduce)').matches),[]);
  useEffect(()=>{
    setError(false);
    const video=ref.current;
    if(!video)return;
    if(playing)video.play().catch(e=>{if(e.name!=='AbortError')setPlaying(false)});
    else video.pause();
  },[playing,film]);
  function advance(direction=1){
    if(!film)return;
    const next=(index+direction+playlist.length)%playlist.length;
    if(next===index && ref.current){ref.current.currentTime=film.previewStart||0;if(playing)ref.current.play().catch(()=>setPlaying(false))}
    setIndex(next);
  }
  function filter(name){setCategory(name);setIndex(0)}
  return <><section className="hero">
    {film && <video key={film.slug} ref={ref} muted playsInline preload="metadata" poster={film.poster} src={film.preview || film.fullVideo}
      onLoadedMetadata={e=>{const start=film.previewStart||0;if(start<e.target.duration)e.target.currentTime=start}}
      onError={()=>{setError(true);setPlaying(false)}} onEnded={()=>advance()} onTimeUpdate={e=>{if(playing && e.target.currentTime>=(film.previewStart||0)+5)advance()}}/>}
    <div className="overlay"/><div className="heroIntro"><p className="label">Mumbai / Available across India</p><h1>Pratik <em>Pillai</em></h1><p>Cinematographer, editor &amp; AI filmmaker.</p></div>
    <div className="transport"><div><p className="label">{film?.sample?'Concept preview':'Screening room'} {film && ' / '+String(index+1).padStart(2,'0')+' of '+String(playlist.length).padStart(2,'0')}</p>{film?<Link href={'/films/'+film.slug}>{film.title} <small>· {film.role}</small></Link>:<p>Films coming soon</p>}</div>{film && <div className="controls"><Link href={'/films/'+film.slug}>{film.sample?'View study':'Watch film'}</Link><button aria-label="Previous preview" onClick={()=>advance(-1)}>‹</button><button aria-label={playing?'Pause preview':'Play preview'} onClick={()=>setPlaying(!playing)}>{playing?'Ⅱ':'▶'}</button><button aria-label="Next preview" onClick={()=>advance()}>›</button></div>}</div>{error && <span role="status" className="notice">Preview unavailable</span>}
  </section><section id="work"><div className="archiveHeading"><div><p className="label">Film archive</p><h2>Work index</h2></div><span>{visible.length} {visible.length===1?'film':'films'}</span></div>
    <div className="filters">{['All',...data.categories].map(c=><button key={c} aria-pressed={category===c} onClick={()=>filter(c)}>{c}</button>)}</div>
    <div className="archiveGrid"><div className="globe"><Sphere films={visible}/><p>Drag to rotate · Select a frame</p></div><div className="list">{visible.map((f,i)=><Link href={'/films/'+f.slug} key={f.slug}><img src={f.poster} alt="" loading="lazy"/><div><small>{f.category}{f.sample?' / Study':''}</small><h3>{f.title}</h3></div><span>{String(i+1).padStart(2,'0')}</span></Link>)}{!visible.length && <p>This collection is awaiting its first film.</p>}</div></div></section></>;
}
