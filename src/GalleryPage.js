import React, { useEffect, useState, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { useLocation, useParams } from 'react-router-dom';
import { PinataSDK } from 'pinata';

// Restore your existing configuration. Never ship a privileged JWT in a public frontend.
const PINATA_SECRET_API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ1c2VySW5mb3JtYXRpb24iOnsiaWQiOiJlZGE3OTU1ZS01NThhLTQ0YjItYmUwYS0xMmE5NTRhYmYxZGMiLCJlbWFpbCI6InJvaW92ZXJAcHJvdG9uLm1lIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsInBpbl9wb2xpY3kiOnsicmVnaW9ucyI6W3siZGVzaXJlZFJlcGxpY2F0aW9uQ291bnQiOjEsImlkIjoiRlJBMSJ9LHsiZGVzaXJlZFJlcGxpY2F0aW9uQ291bnQiOjEsImlkIjoiTllDMSJ9XSwidmVyc2lvbiI6MX0sIm1mYV9lbmFibGVkIjpmYWxzZSwic3RhdHVzIjoiQUNUSVZFIn0sImF1dGhlbnRpY2F0aW9uVHlwZSI6InNjb3BlZEtleSIsInNjb3BlZEtleUtleSI6ImIxYWRiNjVmMjdmZWNhMmIxY2RjIiwic2NvcGVkS2V5U2VjcmV0IjoiNmUzY2RjNmExNWU1YThhNWUxNTkwMmI5NGUwMWM1MjgyY2U0ODM3ODBhMWY0ZjcwMzQxYzI3NTFjYjVhNTlkZCIsImV4cCI6MTc2NDQxMjU3Nn0.FD15exn56ICeP46SOWpCXkOqpgsR1Evh9Cde9-xnUjI';  // Replace with your Infura Project Secret
const pinata = new PinataSDK({
  pinataJwt: PINATA_SECRET_API_KEY,
  pinataGateway: "https://magenta-able-dormouse-779.mypinata.cloud",
});
const css = `
.pb,.pb-view{font-family:Inter,system-ui,sans-serif;color:#F5F4F3;box-sizing:border-box;line-height:1.5} .pb *,.pb-view *{box-sizing:border-box} .pb{min-height:100vh;background:#21252A;padding:24px} .pb-wrap{max-width:1320px;margin:auto} .pb-top,.pb-tools,.pb-bottom,.pb-vtop,.pb-vtools{display:flex;align-items:center;gap:12px;flex-wrap:wrap} .pb-top{justify-content:space-between;padding:12px 0 28px} .pb-brand{font-size:24px;font-weight:800;letter-spacing:-1px;color:#F5F4F3;text-decoration:none} .pb-brand b,.pb-accent{color:#C4ED31} .pb-panel{background:#2E323A;border:1px solid #454a52;border-radius:20px;padding:clamp(16px,3vw,32px)} .pb h1{font-size:clamp(28px,5vw,44px);margin:0;letter-spacing:-1px;color:#F5F4F3} .pb p{color:#c1c5cb;white-space:pre-wrap;overflow-wrap:anywhere} .pb-tools{justify-content:space-between;margin-bottom:20px} .pb button,.pb-view button,.pb-view a{font:inherit;cursor:pointer;border:1px solid #555b64;border-radius:10px;background:#2E323A;color:#F5F4F3;padding:10px 14px;text-decoration:none;line-height:1.2} .pb button:hover,.pb-view button:hover,.pb-view a:hover{border-color:#C4ED31;color:#C4ED31} .pb button:focus-visible,.pb-view button:focus-visible{outline:2px solid #C4ED31;outline-offset:3px} .pb button.pb-primary{background:#C4ED31;color:#21252A;border-color:#C4ED31;font-weight:700} .pb-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,230px),1fr));gap:16px} .pb button.pb-tile{padding:0;overflow:hidden;text-align:left;background:#21252A;border-radius:14px;min-width:0} .pb-tile img{width:100%;aspect-ratio:4/3;object-fit:cover;display:block;cursor:zoom-in} .pb-tile span{display:block;padding:12px;font-size:14px} .pb-bottom{justify-content:space-between;color:#aeb4bd;font-size:13px;padding:24px 0} .pb-state{text-align:center;padding:70px 16px} .pb-view{position:fixed;inset:0;z-index:2147483647;background:#101215;display:flex;flex-direction:column;overflow:hidden} .pb-vtop{padding:12px 16px;justify-content:space-between;background:#21252A;flex-shrink:0} .pb-vtools{gap:6px} .pb-vtools button{min-width:42px} .pb-stage{position:relative;flex:1;min-height:0;overflow:hidden;display:flex;align-items:center;justify-content:center;touch-action:none} .pb-stage img{width:100%;height:100%;object-fit:contain;user-select:none;pointer-events:none;transform-origin:center} .pb-view .pb-arrow{position:absolute;top:50%;transform:translateY(-50%);z-index:2;border-radius:50%;font-size:30px;width:50px;height:50px;padding:0;background:#21252add} .pb-prev{left:12px}.pb-next{right:12px} .pb-view button:disabled{opacity:.35;cursor:default} .pb-thumbs{display:flex;gap:8px;overflow-x:auto;padding:10px;background:#21252A;flex-shrink:0} .pb-view .pb-thumb{padding:2px;flex:0 0 68px;height:54px;overflow:hidden} .pb-thumb img{width:100%;height:100%;object-fit:cover;border-radius:6px} .pb-view .pb-thumb[aria-current=true]{border:2px solid #C4ED31} .pb-hint{text-align:center;font-size:12px;color:#b9bec5;padding:6px;background:#21252A} @media(max-width:600px){.pb{padding:12px}.pb-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.pb-vtop{padding:8px;gap:8px}.pb-vtools button{padding:8px;min-width:34px}.pb-view .pb-arrow{width:40px;height:40px}.pb-hint{display:none}.pb-top{padding-bottom:16px}}
`;

export default function GalleryPage() {
  const { bunkerId } = useParams();
  const { search } = useLocation();
  const jsonUrl = new URLSearchParams(search).get('x');
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [description, setDescription] = useState('');
  const [notice, setNotice] = useState(false);
  const [failed, setFailed] = useState({});
  const [index, setIndex] = useState(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({x:0,y:0});
  const [copied, setCopied] = useState('');
  const stage = useRef(null);
  const viewer = useRef(null);
  const closeButton = useRef(null);
  const opener = useRef(null);
  const gesture = useRef(null);
  const deletionKeys = useRef(new Set());
  const active = index !== null && index < images.length;

  useEffect(() => {
    let cancelled = false;
    const controller = new AbortController();
    setLoading(true); setError(''); setImages([]); setFailed({}); setIndex(null); setNotice(false); setDescription('');
    async function fetchData() {
      try {
        const signed = await pinata.gateways.createSignedURL({cid:bunkerId, expires:3000});
        const response = await fetch(`https://photobunker.pro/proxy?url=${encodeURIComponent(signed)}`, {signal:controller.signal});
        if (!response.ok || !(response.headers.get('content-type') || '').includes('application/json')) throw new Error('Галлерея будет доступна в ближайшее время');
        const data = await response.json();
        const result = await Promise.all(data.images.map(async (image,i) => ({
          url: await pinata.gateways.createSignedURL({cid:image.url.split('files/')[1], expires:3000}),
          name: image.name || image.filename || `Изображение ${i+1}`
        })));
        if (cancelled) return;
        setImages(result); setDescription(typeof data.description === 'string' ? data.description : '');
        if (data.timex === 1 && Array.isArray(data.xec)) {
          setNotice(true);
          const ids = data.xec.map(entry => entry.id);
          const key = JSON.stringify(ids);
          if (ids.length && !deletionKeys.current.has(key)) {
            deletionKeys.current.add(key);
            setTimeout(async () => { try { await pinata.files.delete(ids); } catch (e) { console.error('Error deleting files:', e); } },4000);
          }
        }
      } catch(e) { if (!cancelled) setError(e.message); }
      finally { if (!cancelled) setLoading(false); }
    }
    fetchData();
    return () => { cancelled=true; controller.abort(); };
  }, [bunkerId,jsonUrl]);

  const reset = useCallback(() => {setZoom(1);setPan({x:0,y:0});},[]);
  const move = useCallback(delta => {setIndex(i => i === null || !images.length ? i : (i+delta+images.length)%images.length);reset();},[images.length,reset]);
  const changeZoom = useCallback(delta => {setZoom(z => Math.max(1,Math.min(5,z+delta)));setPan({x:0,y:0});},[]);
  const close = useCallback(() => {setIndex(null);reset();},[reset]);
  useEffect(() => {
    if (!active) return;
    const old = document.body.style.overflow;
    document.body.style.overflow='hidden'; closeButton.current?.focus();
    const key = e => {
      if(e.key==='Escape'){e.preventDefault();close();}
      if(e.key==='ArrowLeft'){e.preventDefault();move(-1);}
      if(e.key==='ArrowRight'){e.preventDefault();move(1);}
      if(e.key==='+' || e.key==='='){e.preventDefault();changeZoom(.5);}
      if(e.key==='-'){e.preventDefault();changeZoom(-.5);}
      if(e.key==='Tab'){
        const items=Array.from(viewer.current?.querySelectorAll('button:not(:disabled),a[href]') || []);
        if(!items.length)return;
        if(e.shiftKey && document.activeElement===items[0]){e.preventDefault();items[items.length-1].focus();}
        else if(!e.shiftKey && document.activeElement===items[items.length-1]){e.preventDefault();items[0].focus();}
      }
    };
    document.addEventListener('keydown',key);
    return () => {document.body.style.overflow=old;document.removeEventListener('keydown',key);opener.current?.focus();};
  },[active,close,move,changeZoom]);
  useEffect(() => {if(active) viewer.current?.querySelector('[aria-current="true"]')?.scrollIntoView({block:'nearest',inline:'nearest'});},[active,index]);
  useEffect(() => {
    const el=stage.current;if(!active || !el)return;
    const wheel=e=>{e.preventDefault();changeZoom(e.deltaY<0?.25:-.25);};
    el.addEventListener('wheel',wheel,{passive:false});return()=>el.removeEventListener('wheel',wheel);
  },[active,changeZoom]);
  const open = (i,e) => {opener.current=e.currentTarget;reset();setIndex(i);};
  const copy = async () => {try{await navigator.clipboard.writeText(window.location.href);setCopied('Ссылка скопирована');}catch{setCopied('Скопируйте ссылку из адресной строки');}};
  const fullscreen = async () => {try{if(document.fullscreenElement) await document.exitFullscreen();else if(viewer.current?.requestFullscreen) await viewer.current.requestFullscreen();}catch(e){console.warn('Fullscreen unavailable',e);}};
  const pointerDown=e=>{if(e.target.closest('button'))return;gesture.current={x:e.clientX,y:e.clientY,pan,id:e.pointerId};e.currentTarget.setPointerCapture(e.pointerId);};
  const pointerMove=e=>{const g=gesture.current;if(!g || g.id!==e.pointerId || zoom===1)return;const w=stage.current.clientWidth*(zoom-1)/2,h=stage.current.clientHeight*(zoom-1)/2;setPan({x:Math.max(-w,Math.min(w,g.pan.x+e.clientX-g.x)),y:Math.max(-h,Math.min(h,g.pan.y+e.clientY-g.y))});};
  const pointerUp=e=>{const g=gesture.current;gesture.current=null;if(g && zoom===1 && Math.abs(e.clientX-g.x)>50 && Math.abs(e.clientY-g.y)<80)move(e.clientX<g.x?1:-1);};
  return <div className="pb"><style>{css}</style><div className="pb-wrap">
    <div className="pb-top"><a className="pb-brand" href="/">Photo<b>Bunker</b></a><span className="pb-accent">IPFS · Галерея</span></div>
    <section className="pb-panel"><div className="pb-tools"><div><h1>Галерея</h1><p>{loading?'Загрузка…':`${images.length} изображений`}</p></div><button className="pb-primary" onClick={copy}>Копировать ссылку</button></div>
    {copied && <p role="status">{copied}</p>}{description && <p>{description}</p>}{notice && <p role="status">Временная галерея: файлы могут стать недоступны.</p>}
    {loading ? <div className="pb-state" role="status">Загрузка… Ожидайте</div> : error ? <div className="pb-state" role="alert"><p>{error}</p><button onClick={()=>window.location.reload()}>Повторить</button></div> : !images.length ? <div className="pb-state">Нет изображений</div> : <div className="pb-grid">{images.map((image,i)=><button className="pb-tile" key={i} onClick={e=>open(i,e)}>{failed[i]?<div className="pb-state">Файл недоступен</div>:<img src={image.url} alt={image.name} loading="lazy" onError={()=>setFailed(f=>({...f,[i]:true}))}/>}<span>{image.name}</span></button>)}</div>}
    </section><div className="pb-bottom"><span>Бесплатное хранилище нового поколения для ваших медиафайлов</span><span>PhotoBunker</span></div>
  </div>{active && createPortal(<div className="pb-view" ref={viewer} role="dialog" aria-modal="true" aria-label="Просмотр изображений"><style>{css}</style>
    <div className="pb-vtop"><div>{index+1} / {images.length} · {images[index].name}</div><div className="pb-vtools"><button onClick={()=>changeZoom(-.5)} disabled={zoom===1} aria-label="Уменьшить">−</button><button onClick={reset} aria-label="Сбросить масштаб">{Math.round(zoom*100)}%</button><button onClick={()=>changeZoom(.5)} disabled={zoom===5} aria-label="Увеличить">+</button><button onClick={fullscreen} aria-label="Полноэкранный режим">⛶</button><a href={images[index].url} target="_blank" rel="noreferrer">Оригинал</a><button ref={closeButton} onClick={close} aria-label="Закрыть">✕</button></div></div>
    <div className="pb-stage" ref={stage} onPointerDown={pointerDown} onPointerMove={pointerMove} onPointerUp={pointerUp} onPointerCancel={()=>{gesture.current=null;}} onDoubleClick={e=>{if(!e.target.closest('button')){if(zoom>1)reset();else changeZoom(1);}}} style={{cursor:zoom>1?'grab':'zoom-in'}}>
      {failed[index]?<p>Файл недоступен</p>:<img key={index} src={images[index].url} alt={images[index].name} draggable={false} onError={()=>setFailed(f=>({...f,[index]:true}))} style={{transform:`translate(${pan.x}px,${pan.y}px) scale(${zoom})`}}/>}
      <button className="pb-arrow pb-prev" disabled={images.length<2} onClick={()=>move(-1)} aria-label="Предыдущее изображение">‹</button><button className="pb-arrow pb-next" disabled={images.length<2} onClick={()=>move(1)} aria-label="Следующее изображение">›</button>
    </div><div className="pb-thumbs">{images.map((image,i)=><button className="pb-thumb" key={i} aria-current={i===index} aria-label={image.name} onClick={()=>{setIndex(i);reset();}}>{!failed[i] && <img src={image.url} alt="" loading="lazy"/>}</button>)}</div><div className="pb-hint">← → Навигация · Колесо мыши / + − Масштаб · Esc Закрыть</div>
  </div>,document.body)}</div>;
}
