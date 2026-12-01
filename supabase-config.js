
// GGC 2.0 - Supabase Configuration

const SUPABASE_URL =
    "https://kjajgonmvrryxhkmxjzp.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
    "sb_publishable_uy-U11DUDOfiQsbAqeP2JA_xyfkc1fm";

const ggcDB = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
