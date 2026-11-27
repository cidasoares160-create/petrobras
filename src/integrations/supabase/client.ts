// Cliente Supabase do projeto — gerado pelo GeckoAI ao vincular o banco.
// A chave abaixo é a publishable/anon: pública por design (RLS protege os dados).
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://mcuyxhiglgrtqikjemqa.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_G6oXveNSEU-vgbpvCjAi7g_1RL8FxtG';

// O armazenamento do navegador guarda somente a sessão do Auth, nunca os dados do clube.
const db = () => new Promise<IDBDatabase>((resolve, reject) => {
  const open = indexedDB.open('posto-auth', 1);
  open.onupgradeneeded = () => open.result.createObjectStore('session');
  open.onsuccess = () => resolve(open.result);
  open.onerror = () => reject(open.error);
});
const memory = new Map<string,string>();
async function sessionValue(key:string, value?: string | null):Promise<string | null> {
  try {
    const conn = await db();
    return await new Promise<string | null>((resolve,reject) => {
      const tx = conn.transaction('session', value === undefined ? 'readonly' : 'readwrite');
      const store = tx.objectStore('session');
      const req = value === undefined ? store.get(key) : value === null ? store.delete(key) : store.put(value,key);
      tx.oncomplete = () => {conn.close();resolve(value === undefined ? req.result ?? null : null)};
      tx.onerror = tx.onabort = () => {conn.close();reject(tx.error)};
    });
  } catch {
    if (value === null) memory.delete(key); else if (value !== undefined) memory.set(key,value);
    return memory.get(key) ?? null;
  }
}
export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {auth:{storage:{
  getItem:(key:string)=>sessionValue(key),
  setItem:async(key:string,value:string)=>{await sessionValue(key,value)},
  removeItem:async(key:string)=>{await sessionValue(key,null)}
}}});
