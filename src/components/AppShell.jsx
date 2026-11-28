import {useEffect,useRef,useState} from 'react';
import {Link,NavLink,useLocation} from 'react-router-dom';
import {Brand,Icon} from './Icons';
const navItems=[['/','home','Início'],['/clube','wallet','Meu clube'],['/check-in','scan','Check-in'],['/beneficios','gift','Benefícios'],['/perfil','user','Perfil']];
export function Shell({children,club}){const {pathname}=useLocation();const [install,setInstall]=useState(null),[installed,setInstalled]=useState(()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true),[hint,showHint]=useState(false);const dialog=useRef(null);
 useEffect(()=>{window.scrollTo(0,0);showHint(false)},[pathname]);
 useEffect(()=>{const offer=e=>{e.preventDefault();setInstall(e)},done=()=>{setInstall(null);setInstalled(true)};window.addEventListener('beforeinstallprompt',offer);window.addEventListener('appinstalled',done);return()=>{window.removeEventListener('beforeinstallprompt',offer);window.removeEventListener('appinstalled',done)}},[]);
 useEffect(()=>{if(hint)dialog.current?.showModal();else dialog.current?.close()},[hint]);
 async function add(){if(install){try{await install.prompt();await install.userChoice}catch{showHint(true)}setInstall(null)}else showHint(true)}
 return <><a className="skip" href="#conteudo">Pular para o conteúdo</a><header className="topbar"><div className="wrap topbar-inner"><Link aria-label="Ir para início" className="brand-link" to="/"><Brand store={club.store}/></Link><nav className="wide-nav" aria-label="Principal">{[['/','Início'],['/clube','Meu clube'],['/beneficios','Benefícios'],['/posto','O posto']].map(([p,t])=><NavLink key={p} to={p} end>{t}</NavLink>)}</nav><Link className="login-link" to={club.session?'/perfil':'/entrar'}><Icon name="user" size={16}/>{club.session?'Meu perfil':'Entrar'}</Link></div></header><main className="wrap content" id="conteudo" tabIndex="-1"><div className="context-bar"><span><i/>{pathname==='/gestao'?'Gestão do posto':pathname==='/acompanhamento'?'Acompanhamento autorizado':pathname==='/caixa'?'Área do caixa':'Área do cliente'}</span><button onClick={add} disabled={installed}><Icon name="download" size={14}/>{installed?'App instalado':'Instalar app'}</button></div>{club.storeError&&<p role="status" className="notice">{club.storeError} <button className="text-link" onClick={club.retryStore}>Tentar novamente</button></p>}{children}</main><footer><div className="wrap footer-inner"><Brand store={club.store}/><span>Clube independente do estabelecimento.</span><div><Link to="/termos">Termos</Link><Link to="/privacidade">Privacidade</Link></div></div></footer><nav className="mobile-nav" aria-label="Navegação do cliente">{navItems.map(([p,i,t])=><NavLink end to={p} key={p}><Icon name={i} size={21}/><span>{t}</span></NavLink>)}</nav><dialog ref={dialog} onCancel={()=>showHint(false)} onClose={()=>showHint(false)} aria-labelledby="install-title"><div className="dialog-head"><span className="icon-box mint"><Icon name="download"/></span><button autoFocus className="circle-link" aria-label="Fechar" onClick={()=>showHint(false)}><Icon name="close" size={18}/></button></div><h2 id="install-title">Instalar Posto Experience</h2><p><b>No iPhone:</b> abra o site publicado no Safari, toque em Compartilhar e em “Adicionar à Tela de Início”.</p><p><b>No Android:</b> abra no Chrome, toque no menu e em “Instalar aplicativo” ou “Adicionar à tela inicial”, se disponível.</p><p>Dentro de uma prévia, abra o site em uma aba própria para instalar.</p></dialog></>}
const energyDuration=2050;
const energyLoadLimit=1200;
const motionPreference='(prefers-reduced-motion: reduce)';

export function EnergyLogo(){
 const {pathname,hash}=useLocation();
 const visible=pathname==='/'&&!hash.includes('access_token');
 const [reduced,setReduced]=useState(()=>matchMedia(motionPreference).matches);
 const [opening,setOpening]=useState(()=>visible&&!reduced);
 const [ready,setReady]=useState(false),[failed,setFailed]=useState(false);
 const logo=useRef(null);

 useEffect(()=>{
  const query=matchMedia(motionPreference);
  const update=()=>setReduced(query.matches);
  update();
  query.addEventListener?.('change',update);
  return()=>query.removeEventListener?.('change',update);
 },[]);

 useEffect(()=>{
  if(!opening)return;
  const finish=()=>setOpening(false);
  if(!visible||reduced||failed){finish();return}
  const timer=window.setTimeout(finish,ready?energyDuration+120:energyLoadLimit);
  // A abertura não rouba o foco nem espera pela imagem se a pessoa já começou a usar o Início.
  const pointer=event=>{if(!logo.current?.contains(event.target))finish()};
  const keyboard=event=>{if(event.key==='Escape'||event.key==='Tab')finish()};
  window.addEventListener('pointerdown',pointer,true);
  window.addEventListener('keydown',keyboard,true);
  return()=>{
   window.clearTimeout(timer);
   window.removeEventListener('pointerdown',pointer,true);
   window.removeEventListener('keydown',keyboard,true);
  };
 },[opening,visible,reduced,ready,failed]);

 function prepareImage(event){
  const image=event.currentTarget;
  const show=()=>{if(image.isConnected)setReady(true)};
  if(typeof image.decode==='function'){
   image.decode().then(show,()=>{if(image.isConnected)setFailed(true)});
  }else show();
 }

 if(!visible||failed)return null;
 const playing=opening&&ready&&!reduced;
 const Logo=reduced?'div':'button';
 const controls=reduced?{}:{type:'button',disabled:!ready,onClick:()=>setOpening(play=>!play),
  'aria-label':playing?'Encerrar abertura Petrobras':'Rever abertura Petrobras',
  title:playing?'Encerrar abertura':'Rever abertura'};
 return <Logo {...controls} ref={logo} className="energy-logo" data-ready={ready} data-opening={playing}
  style={{'--energy-duration':`${energyDuration}ms`}}
  onAnimationEnd={event=>{if(event.target===event.currentTarget&&event.animationName==='energy-dock')setOpening(false)}}>
  <span className="energy-frame" aria-hidden="true"/>
  <span className="energy-sphere">
   <img src="/images/logo-energia-orbital.jpg" width="1024" height="1024" decoding="async"
    alt={reduced?'Petrobras — Energia que move o seu mundo':''}
    onLoad={prepareImage} onError={()=>setFailed(true)}/>
  </span>
 </Logo>
}
