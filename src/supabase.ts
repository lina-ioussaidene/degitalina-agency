import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://gfqsrabhgjvbkxfywmok.supabase.co'; 
const supabaseAnonKey = 'sb_publishable_fX8nYoPSuzX4ee35EHMRgg_rxm4afd8';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);