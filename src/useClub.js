import {useCallback,useEffect,useState} from 'react';
import {supabase as db} from './integrations/supabase/client';
export {db};
export function friendly(error){const msg=String(error?.message||'');if(/invalid login credentials/i.test(msg))return 'E-mail ou senha incorretos.';if(/email not confirmed/i.test(msg))return 'Confirme o cadastro pelo link enviado ao seu e-mail.';if(/rate limit|too many/i.test(msg))return 'Muitas tentativas. Aguarde alguns minutos e tente novamente.';if(/password/i.test(msg))return 'A senha precisa ser diferente da atual e atender ao mínimo de segurança.';if(/session|expired/i.test(msg))return 'Sua sessão expirou. Entre novamente.';return 'Não foi possível concluir. Confira sua conexão e tente novamente.'}
export function useClub(){
 const [store,setStore]=useState({name:'Posto Experience'}),[news,setNews]=useState([]),[storeError,setStoreError]=useState(''),[storeTry,retryStore]=useState(0);
 const [session,setSession]=useState(null),[authReady,ready]=useState(false),[recover,setRecover]=useState(false);
 const [member,setMember]=useState(null),[personal,setPersonal]=useState(null),[consents,setConsents]=useState([]),[deletion,setDeletion]=useState(null),[loading,setLoading]=useState(false),[accountError,setAccountError]=useState(''),[epoch,tick]=useState(0);
 const reload=useCallback(()=>tick(n=>n+1),[]);
 useEffect(()=>{let live=true;async function load(){setStoreError('');try{const {data,error}=await db.from('stores').select('id,name,store_settings(*)').eq('slug','posto-experience').single();if(error)throw error;
 if(!live)return;
 setStore({id:data.id,name:data.name,...(Array.isArray(data.store_settings)?data.store_settings[0]:data.store_settings)});
 const q=await db.from('store_news').select('id,title,description,image_url,link_url,ends_at').eq('store_id',data.id).order('starts_at',{ascending:false});if(live){setNews(q.data||[]);if(q.error)setStoreError('As novidades não carregaram.')}}catch{if(live)setStoreError('Não foi possível carregar os dados do posto.')}}load();return()=>{live=false}},[storeTry]);
 useEffect(()=>{const {data}=db.auth.onAuthStateChange((event,s)=>{setSession(s);ready(true);if(event==='PASSWORD_RECOVERY')setRecover(true);if(!s)setRecover(false)});return()=>data.subscription.unsubscribe()},[]);
 const uid=session?.user.id;
 const [resolved,setResolved]=useState(null);
 const identity=uid&&store.id?uid+':'+store.id:null;
 useEffect(()=>{let live=true;setAccountError('');if(!identity){setResolved(null);setMember(null);setPersonal(null);setDeletion(null);setConsents([]);setLoading(false);return}setLoading(true);
 async function load(){try{const q=await db.from('customers').select('marketing,joined_at,birthday_mmdd').eq('store_id',store.id).eq('user_id',uid).maybeSingle();if(q.error)throw q.error;
 let m=q.data;const meta=session.user.user_metadata||{};
 if(!m&&meta.club_slug==='posto-experience'&&meta.terms==='2026-01'){const j=await db.rpc('join_club',{p_store:store.id,p_name:meta.full_name,p_phone:meta.phone,p_terms:true,p_marketing:meta.marketing===true});if(j.error)throw j.error;const c=await db.from('customers').select('marketing,joined_at').eq('user_id',uid).eq('store_id',store.id).single();if(c.error)throw c.error;m=c.data}
 const [p,h,r]=await Promise.all([db.from('profiles').select('full_name,phone').eq('id',uid).maybeSingle(),db.from('consent_records').select('id,purpose,accepted,recorded_at').eq('store_id',store.id).eq('user_id',uid).order('recorded_at',{ascending:false}),db.from('privacy_requests').select('status,requested_at').eq('store_id',store.id).eq('user_id',uid).eq('status','pendente').maybeSingle()]);if(p.error||h.error||r.error)throw p.error||h.error||r.error;
 if(live){setMember(m);setPersonal(p.data);setConsents(h.data);setDeletion(r.data)}}catch(e){if(live)setAccountError(friendly(e))}finally{if(live){setLoading(false);setResolved(identity)}}}load();return()=>{live=false}},[uid,store.id,epoch]);
 return {store,news,storeError,retryStore:()=>retryStore(x=>x+1),session,authReady,recover,setRecover,member:identity&&identity===resolved?member:null,personal:identity&&identity===resolved?personal:null,consents:identity&&identity===resolved?consents:[],deletion:identity&&identity===resolved?deletion:null,loading:!!identity&&identity!==resolved,refreshing:loading,accountError,reload};
}
