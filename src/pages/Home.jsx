import {useState} from 'react';
import {Link} from 'react-router-dom';
import {Icon,safeUrl} from '../components/Icons';
import {useResource,walletQuery} from '../components/ClubTools';

const slides=[
 {title:'Planeje sua parada',accent:'no Posto Experience',copy:'Confira os horários e serviços do posto. No clube, você acompanha suas compras registradas e seu saldo de pontos.',image:'/images/posto-estrada.jpg',caption:'Sobre o posto',captionPath:'/posto',icon:'pin'},
 {title:'Confira suas compras no clube',copy:'Apresente seu cartão do clube ou informe o telefone cadastrado no caixa. Acompanhe as compras confirmadas na carteira.',image:'/images/abastecimento.jpg',caption:'Registro de compras',captionPath:'/guia/compra',icon:'fuel',cta:'Ver como registrar compras'},
 {title:'Confira os horários antes de sair',copy:'Veja onde fica o posto e consulte os serviços e canais de atendimento disponíveis.',image:'/images/pausa.jpg',caption:'Informações do posto',captionPath:'/posto',icon:'compass',cta:'Ver localização e horários'}
];
const shortcuts=[['scan','Fazer check-in','Use o QR Code do caixa','/check-in'],['wallet','Minha carteira','Cartão e saldo de pontos','/clube'],['gift','Ver recompensas','Opções e regras de resgate','/beneficios'],['pin','Sobre o posto','Endereço, horários e serviços','/posto']];
const homeGuideTitles={compra:'Como o caixa registra a compra',clube:'Como entrar no clube',visita:'Prepare sua visita ao posto'};
export const guides=[{slug:'compra',tag:'Abastecimento',title:'Abasteça e participe',image:'/images/abastecimento.jpg',desc:'Saiba como funciona a confirmação de compras no caixa.'},{slug:'clube',tag:'Guia do clube',title:'Por dentro do clube',desc:'Conheça sua área do cliente e as regras de participação.'},{slug:'visita',tag:'Sua visita',title:'Planeje sua parada',image:'/images/pausa.jpg',desc:'Encontre serviços e canais de atendimento do posto.'}];
export function ClubArt(){return <div className="club-art" aria-hidden="true"><div className="road-lines"/><div className="mini-pass"><div><Icon name="bolt" size={14}/> Experience</div><b>Clube de<br/>vantagens</b><span>MEMBRO DO CLUBE</span></div></div>}
export function GuideCard({g,title=g.title}){return <Link to={'/guia/'+g.slug} className="guide-card">{g.image?<img src={g.image} alt="" loading="lazy"/>:<ClubArt/>}<div className="guide-shade"/><div className="guide-content"><span className="photo-tag">{g.tag}</span><div><h3>{title}</h3><span className="circle-link"><Icon name="out" size={16}/></span></div></div></Link>}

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
    {n===0?<a className="btn station-cta" href="#portais">Ver atalhos do posto <Icon name="layers" size={17}/></a>:<Link className="btn station-cta" to={s.captionPath}>{s.cta}<Icon name="arrow" size={17}/></Link>}
    {n===0&&<Link className="station-secondary" to={club.session?'/clube':'/cadastro'}>{club.session?'Consultar minha carteira':'Criar conta no clube'}</Link>}
   </div>
  </div>
  <div className="station-caption"><Link to={s.captionPath}><Icon name={s.icon} size={16}/>{s.caption}</Link><div className="station-switch"><button type="button" aria-label="Destaque anterior" onClick={()=>change(-1)}><Icon name="left" size={17}/></button><span>{n+1} / {slides.length}</span><button type="button" aria-label="Próximo destaque" onClick={()=>change(1)}><Icon name="right" size={17}/></button></div></div>
 </section>
}
function CustomerStops({club}){
 const u=club.session?.user.id,s=club.store.id;const wallet=useResource(u&&s&&club.member&&s+u,()=>walletQuery(s,u),30000);
 return <section id="portais" className="station-portals" tabIndex={-1} aria-labelledby="portais-titulo">
  <header className="portal-heading"><span>Visita e clube</span><h2 id="portais-titulo">Atalhos do posto</h2></header>
  <nav className="stop-links" aria-label="Acesso rápido ao posto">{shortcuts.map(([icon,title,desc,path])=><Link key={path} to={path}><span className="stop-icon"><Icon name={icon} size={23}/></span><span><strong>{title}</strong><small>{path==='/clube'&&wallet.data?`${wallet.data.points} pontos na carteira`:desc}</small></span><Icon className="stop-chevron" name="right" size={15}/></Link>)}</nav>
 </section>
}
export default function Home({club}){return <div className="station-home">
 <StationFeature club={club}/><CustomerStops club={club}/>
 <section className="home-section"><div className="section-head"><div><h2>Guias do posto e do clube</h2><p>Saiba como registrar compras, participar do clube e preparar sua visita.</p></div><Link className="text-link" to="/explorar">Ver todos os guias <Icon name="arrow" size={16}/></Link></div><div className="guide-grid">{guides.map(g=><GuideCard g={g} title={homeGuideTitles[g.slug]} key={g.slug}/>)}</div></section>
 <section className="news-strip"><span className="icon-box sage"><Icon name="news"/></span><div><h3>Novidades e promoções</h3><p>{club.news[0]?.title||'Acompanhe as ofertas que o posto publicar.'}</p></div><Link className="circle-link" aria-label="Ver novidades e promoções" to="/novidades"><Icon name="arrow" size={18}/></Link></section>
 <nav className="station-staff" aria-label="Acesso da equipe"><b>Acesso da equipe</b><Link className="text-link" to="/caixa"><Icon name="card" size={16}/>Acessar o caixa</Link><Link className="text-link" to="/gestao"><Icon name="lock" size={16}/>Acessar a gestão</Link></nav>
 </div>}
