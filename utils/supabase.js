import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.SUPABASE_URL,
  process.env.SUPABASE_SECRET_KEY,
);
const BUCKET = process.env.BUCKET_NAME;
export { supabase, BUCKET };
