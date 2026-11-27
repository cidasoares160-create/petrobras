import {BrowserRouter,Routes,Route,Navigate,useLocation} from 'react-router-dom';
import {useClub} from './useClub';
import {Shell,Splash} from './components/AppShell';
import Home from './pages/Home';
import {AccountForm,AccountGate,Profile} from './pages/Account';
import {StorePage,News,Explore,Guide,ClubPage,Unavailable,Legal} from './pages/PublicPages';
function Experience(){const club=useClub();const {pathname}=useLocation();return <Shell club={club}><Splash store={club.store}/>{club.recover&&pathname!=='/senha'?<Navigate to="/senha" replace/>:<Routes><Route index element={<Home club={club}/>}/>{['entrar','cadastro','recuperar','senha','completar'].map(m=><Route key={m} path={m} element={<AccountForm key={m} mode={m} club={club}/>}/>) }<Route path="perfil" element={<AccountGate club={club}><Profile club={club}/></AccountGate>}/><Route path="clube" element={club.session?<AccountGate club={club}><ClubPage club={club}/></AccountGate>:<ClubPage club={club}/>}/><Route path="check-in" element={<Unavailable/>}/><Route path="beneficios" element={<Unavailable benefits/>}/><Route path="posto" element={<StorePage club={club}/>}/><Route path="novidades" element={<News club={club}/>}/><Route path="explorar" element={<Explore/>}/><Route path="guia/:slug" element={<Guide/>}/><Route path="termos" element={<Legal store={club.store}/>}/><Route path="privacidade" element={<Legal privacy store={club.store}/>}/><Route path="*" element={<Navigate to="/" replace/>}/></Routes>}</Shell>}
export default function App(){return <BrowserRouter><Experience/></BrowserRouter>}
