/** The Supabase connection that the API uses. */
import { createClient } from '@supabase/supabase-js';

export const database = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_ANON_KEY
);
