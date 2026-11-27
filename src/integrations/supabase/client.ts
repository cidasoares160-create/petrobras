// Cliente Supabase do projeto — gerado pelo GeckoAI ao vincular o banco.
// A chave abaixo é a publishable/anon: pública por design (RLS protege os dados).
import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://mcuyxhiglgrtqikjemqa.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_G6oXveNSEU-vgbpvCjAi7g_1RL8FxtG';

export const supabase = createClient(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY);
