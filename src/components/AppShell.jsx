import {useEffect,useRef,useState} from 'react';
import {Link,NavLink,useLocation} from 'react-router-dom';
import {Brand,Icon,Mark,safeUrl} from './Icons';
const navItems=[['/','home','Início'],['/clube','wallet','Meu clube'],['/check-in','scan','Check-in'],['/beneficios','gift','Benefícios'],['/perfil','user','Perfil']];
export function Shell({children,club}){const {pathname}=useLocation();const [install,setInstall]=useState(null),[installed,setInstalled]=useState(()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true),[hint,showHint]=useState(false);const dialog=useRef(null);
 useEffect(()=>{window.scrollTo(0,0);showHint(false)},[pathname]);
 useEffect(()=>{const offer=e=>{e.preventDefault();setInstall(e)},done=()=>{setInstall(null);setInstalled(true)};window.addEventListener('beforeinstallprompt',offer);window.addEventListener('appinstalled',done);return()=>{window.removeEventListener('beforeinstallprompt',offer);window.removeEventListener('appinstalled',done)}},[]);
 useEffect(()=>{if(hint)dialog.current?.showModal();else dialog.current?.close()},[hint]);
 async function add(){if(install){try{await install.prompt();await install.userChoice}catch{showHint(true)}setInstall(null)}else showHint(true)}
 return <><a className="skip" href="#conteudo">Pular para o conteúdo</a><header className="topbar"><div className="wrap topbar-inner"><Link aria-label="Ir para início" className="brand-link" to="/"><Brand store={club.store}/></Link><nav className="wide-nav" aria-label="Principal">{[['/','Início'],['/clube','Meu clube'],['/beneficios','Benefícios'],['/posto','O posto']].map(([p,t])=><NavLink key={p} to={p} end>{t}</NavLink>)}</nav><Link className="login-link" to={club.session?'/perfil':'/entrar'}><Icon name="user" size={16}/>{club.session?'Meu perfil':'Entrar'}</Link></div></header><main className="wrap content" id="conteudo" tabIndex="-1"><div className="context-bar"><span><i/>{pathname==='/gestao'?'Gestão do posto':pathname==='/acompanhamento'?'Acompanhamento autorizado':pathname==='/caixa'?'Área do caixa':'Área do cliente'}</span><button onClick={add} disabled={installed}><Icon name="download" size={14}/>{installed?'App instalado':'Instalar app'}</button></div>{club.storeError&&<p role="status" className="notice">{club.storeError} <button className="text-link" onClick={club.retryStore}>Tentar novamente</button></p>}{children}</main><footer><div className="wrap footer-inner"><Brand store={club.store}/><span>Clube independente do estabelecimento.</span><div><Link to="/termos">Termos</Link><Link to="/privacidade">Privacidade</Link></div></div></footer><nav className="mobile-nav" aria-label="Navegação do cliente">{navItems.map(([p,i,t])=><NavLink end to={p} key={p}><Icon name={i} size={21}/><span>{t}</span></NavLink>)}</nav><dialog ref={dialog} onCancel={()=>showHint(false)} onClose={()=>showHint(false)} aria-labelledby="install-title"><div className="dialog-head"><span className="icon-box mint"><Icon name="download"/></span><button autoFocus className="circle-link" aria-label="Fechar" onClick={()=>showHint(false)}><Icon name="close" size={18}/></button></div><h2 id="install-title">Instalar Posto Experience</h2><p><b>No iPhone:</b> abra o site publicado no Safari, toque em Compartilhar e em “Adicionar à Tela de Início”.</p><p><b>No Android:</b> abra no Chrome, toque no menu e em “Instalar aplicativo” ou “Adicionar à tela inicial”, se disponível.</p><p>Dentro de uma prévia, abra o site em uma aba própria para instalar.</p></dialog></>}
const welcomeDuration=3000;
const welcomeSeenKey='px-welcome-art-seen';
const welcomeStyleKey='px-welcome-art-style';
const welcomeArt=[
 {src:'/images/abertura-qualidade.jpg'},
 {src:'/images/abertura-estrada.jpg'},
 {src:'/images/abertura-posto-noite.jpg',poster:true},
 {src:'/images/abertura-posto.jpg'},
 {src:'/images/abertura-mais-longe.jpg',poster:true},
 {src:'/images/abertura-move-brasil.jpg',poster:true},
];
function shouldShow(){
 if(location.pathname!=='/'||location.hash.includes('access_token')||matchMedia('(prefers-reduced-motion: reduce)').matches)return false;
 try{return !sessionStorage.getItem(welcomeSeenKey)}catch{return true}
}
function getWelcomeVariant(){
 try{
  const saved=Number(localStorage.getItem(welcomeStyleKey));
  return Number.isInteger(saved)&&saved>=0?saved%welcomeArt.length:0;
 }catch{return 0}
}
export function Splash({store}){
 const [open,setOpen]=useState(shouldShow),[variant]=useState(getWelcomeVariant);
 const [imageStep,setImageStep]=useState(0),[loadedImage,setLoadedImage]=useState(null);
 const el=useRef(null);
 const dismiss=()=>{el.current?.close?.();setOpen(false)};
 useEffect(()=>{
  if(!open)return;
  const dialog=el.current;
  const timer=window.setTimeout(dismiss,welcomeDuration);
  const mq=matchMedia('(prefers-reduced-motion: reduce)');
  const motion=()=>{if(mq.matches)dismiss()};
  mq.addEventListener?.('change',motion);
  try{
   if(!dialog||!dialog.showModal||mq.matches)dismiss();
   else if(!dialog.open){
    dialog.showModal();
    try{sessionStorage.setItem(welcomeSeenKey,'1')}catch{}
    try{localStorage.setItem(welcomeStyleKey,String((variant+1)%welcomeArt.length))}catch{}
   }
  }catch{dismiss()}
  return()=>{window.clearTimeout(timer);mq.removeEventListener?.('change',motion)};
 },[open,variant]);
 if(!open)return null;
 const art=welcomeArt[variant];
 const image=imageStep===0?art.src:imageStep===1?safeUrl(store.splash_images?.[variant%3])||safeUrl(store.logo_url):null;
 const imageClass=imageStep===0?(art.poster?'splash-art--poster':'splash-art--round'):'splash-art--backup';
 const tagline=store.tagline||'Seu abastecimento vale mais.';
 return <dialog className="splash" style={{'--welcome-duration':`${welcomeDuration}ms`}} ref={el} aria-label="Boas-vindas ao posto" onCancel={event=>{event.preventDefault();dismiss()}} onClick={event=>{if(event.target===event.currentTarget)dismiss()}} onAnimationEnd={event=>{if(event.target===event.currentTarget&&event.animationName==='splash-exit')dismiss()}}>
  <div className="splash-body">
   <div className="emblem">
    {image?<img key={image} className={`splash-art ${imageClass}`} data-ready={loadedImage===image} src={image} alt="" decoding="async" onLoad={()=>setLoadedImage(image)} onError={()=>setImageStep(imageStep+1)}/>:<Mark/>}
    <span className="splash-orbit" aria-hidden="true"/>
   </div>
   <p className="splash-motto">Energia que move</p>
   <h2>{store.name}</h2>
   {tagline.trim().toLowerCase()!=='energia que move'&&<p>{tagline}</p>}
   <button onClick={dismiss}>Pular abertura <Icon name="right" size={15}/></button>
  </div>
 </dialog>
}
