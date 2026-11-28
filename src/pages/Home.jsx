import {useState} from 'react';
import {Link} from 'react-router-dom';
import {Icon,safeUrl} from '../components/Icons';
import {useResource,walletQuery} from '../components/ClubTools';

const slides=[
 {title:'Energia que move',accent:'o seu mundo.',copy:'Seja bem-vindo. Escolha abaixo como deseja se conectar com o nosso posto.',image:'/images/posto-estrada.jpg',caption:'O posto',captionPath:'/posto',icon:'pin'},
 {title:'Do caixa para a carteira.',copy:'Entenda como a equipe registra sua compra e onde consultar os pontos depois de pagar.',image:'/images/abastecimento.jpg',caption:'Abastecimento',captionPath:'/guia/compra',icon:'fuel',cta:'Ver guia de compras'},
 {title:'Antes de pegar a estrada.',copy:'Consulte os serviços e os canais de atendimento para planejar sua próxima parada.',image:'/images/pausa.jpg',caption:'Sua visita',captionPath:'/posto',icon:'compass',cta:'Conhecer o posto'}
];
const shortcuts=[['scan','Fazer check-in','Registre sua visita','/check-in'],['wallet','Minha carteira','Cartão e pontos do clube','/clube'],['gift','Benefícios','Consulte as recompensas','/beneficios'],['pin','O posto','Localização e serviços','/posto']];
export const guides=[{slug:'compra',tag:'Abastecimento',title:'Abasteça e participe',image:'/images/abastecimento.jpg',desc:'Saiba como funciona a confirmação de compras no caixa.'},{slug:'clube',tag:'Guia do clube',title:'Por dentro do clube',desc:'Conheça sua área do cliente e as regras de participação.'},{slug:'visita',tag:'Sua visita',title:'Planeje sua parada',image:'/images/pausa.jpg',desc:'Encontre serviços e canais de atendimento do posto.'}];
export function ClubArt(){return <div className="club-art" aria-hidden="true"><div className="road-lines"/><div className="mini-pass"><div><Icon name="bolt" size={14}/> Experience</div><b>Clube de<br/>vantagens</b><span>MEMBRO DO CLUBE</span></div></div>}
export function GuideCard({g}){return <Link to={'/guia/'+g.slug} className="guide-card">{g.image?<img src={g.image} alt="" loading="lazy"/>:<ClubArt/>}<div className="guide-shade"/><div className="guide-content"><span className="photo-tag">{g.tag}</span><div><h3>{g.title}</h3><span className="circle-link"><Icon name="out" size={16}/></span></div></div></Link>}

function StationFeature({club}){
 const [n,setN]=useState(0);const s=slides[n];
 const change=d=>setN(i=>(i+d+slides.length)%slides.length);
 const heroImage=n===0?safeUrl(club.store.hero_url)||s.image:s.image;
 return <section className="station-feature" aria-label="Destaques do posto" aria-roledescription="carrossel">
  <div className="station-photo"><img key={heroImage} src={heroImage} alt="" fetchPriority="high" onError={e=>{if(e.currentTarget.getAttribute('src')!==s.image)e.currentTarget.src=s.image}}/></div>
  <div className="station-copy" aria-live="polite">
   <div className="station-sign"><span aria-hidden="true">BR</span> Petrobras</div>
   <h1>{s.title}{s.accent&&<>{' '}<span>{s.accent}</span></>}</h1><p>{s.copy}</p>
   <div className="station-actions">
    {n===0?<a className="btn station-cta" href="#portais">Explorar portais <Icon name="layers" size={17}/></a>:<Link className="btn station-cta" to={s.captionPath}>{s.cta}<Icon name="arrow" size={17}/></Link>}
    {n===0&&<Link className="station-secondary" to={club.session?'/clube':'/cadastro'}>{club.session?'Abrir minha carteira':'Participar do clube'}</Link>}
   </div>
  </div>
  <div className="station-caption"><Link to={s.captionPath}><Icon name={s.icon} size={16}/>{s.caption}</Link><div className="station-switch"><button type="button" aria-label="Destaque anterior" onClick={()=>change(-1)}><Icon name="left" size={17}/></button><span>{n+1} / {slides.length}</span><button type="button" aria-label="Próximo destaque" onClick={()=>change(1)}><Icon name="right" size={17}/></button></div></div>
 </section>
}
function CustomerStops({club}){
 const u=club.session?.user.id,s=club.store.id;const wallet=useResource(u&&s&&club.member&&s+u,()=>walletQuery(s,u),30000);
 return <section id="portais" className="station-portals" tabIndex={-1} aria-labelledby="portais-titulo">
  <header className="portal-heading"><span>Portais de conexão</span><h2 id="portais-titulo">Conecte-se com a nossa energia</h2></header>
  <nav className="stop-links" aria-label="Acesso rápido ao posto">{shortcuts.map(([icon,title,desc,path])=><Link key={path} to={path}><span className="stop-icon"><Icon name={icon} size={23}/></span><span><strong>{title}</strong><small>{path==='/clube'&&wallet.data?`${wallet.data.points} pontos na carteira`:desc}</small></span><Icon className="stop-chevron" name="right" size={15}/></Link>)}</nav>
 </section>
}
export default function Home({club}){return <div className="station-home">
 <StationFeature club={club}/><CustomerStops club={club}/>
 <section className="home-section"><div className="section-head"><div><h2>Guia da sua parada</h2><p>Da primeira visita ao registro da compra.</p></div><Link className="text-link" to="/explorar">Todos os guias <Icon name="arrow" size={16}/></Link></div><div className="guide-grid">{guides.map(g=><GuideCard g={g} key={g.slug}/>)}</div></section>
 <section className="news-strip"><span className="icon-box sage"><Icon name="news"/></span><div><h3>Novidades e promoções</h3><p>{club.news[0]?.title||'Confira as publicações do posto.'}</p></div><Link className="circle-link" aria-label="Ver novidades e promoções" to="/novidades"><Icon name="arrow" size={18}/></Link></section>
 <nav className="station-staff" aria-label="Acesso da equipe"><b>Equipe do posto</b><Link className="text-link" to="/caixa"><Icon name="card" size={16}/>Área do caixa</Link><Link className="text-link" to="/gestao"><Icon name="lock" size={16}/>Gestão do posto</Link></nav>
 </div>}
