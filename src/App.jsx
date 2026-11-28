import {BrowserRouter,Routes,Route,Navigate,useLocation} from 'react-router-dom';
import {useClub} from './useClub';
import {Shell,Splash} from './components/AppShell';
import Home from './pages/Home';
import {AccountForm,AccountGate,Profile} from './pages/Account';
import {StorePage,News,Explore,Guide,ClubPage,Legal} from './pages/PublicPages';
import {Benefits,CheckIn,Wallet} from './pages/Loyalty';
import Cashier from './pages/Cashier';
import Management from './pages/Management';
import './operation.css';
function Experience(){
 const club=useClub();const {pathname}=useLocation();const account=club.session?.user.id||'visitante';
 const forMember=element=>club.session?<AccountGate club={club}>{element}</AccountGate>:element;
 return <Shell club={club}>{window.self===window.top&&<Splash store={club.store}/>}{club.recover&&pathname!=='/senha'?<Navigate to="/senha" replace/>:<Routes>
 <Route index element={<Home club={club}/>}/>
 {['entrar','cadastro','recuperar','senha','completar'].map(m=><Route key={m} path={m} element={<AccountForm key={m} mode={m} club={club}/>}/>)}
 <Route path="perfil" element={<AccountGate club={club}><Profile club={club}/></AccountGate>}/>
 <Route path="clube" element={club.session?<AccountGate club={club}><Wallet key={account} club={club}/></AccountGate>:<ClubPage club={club}/>}/>
 <Route path="check-in" element={forMember(<CheckIn key={account} club={club}/>)}/>
 <Route path="beneficios" element={forMember(<Benefits key={account} club={club}/>)}/>
 <Route path="caixa" element={<Cashier key={account} club={club}/>}/>
 <Route path="gestao" element={<Management key={'g'+account} club={club}/>}/><Route path="acompanhamento" element={<Management key={'a'+account} club={club} review/>}/>
 <Route path="posto" element={<StorePage club={club}/>}/><Route path="novidades" element={<News club={club}/>}/><Route path="explorar" element={<Explore/>}/><Route path="guia/:slug" element={<Guide/>}/><Route path="termos" element={<Legal store={club.store}/>}/><Route path="privacidade" element={<Legal privacy store={club.store}/>}/><Route path="*" element={<Navigate to="/" replace/>}/>
 </Routes>}</Shell>
}
export default function App(){return <BrowserRouter><Experience/></BrowserRouter>}
