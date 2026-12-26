
const SUPABASE_URL = "https://byhzkdcndxcxwgkgqwbp.supabase.co";

const SUPABASE_PUBLISHABLE_KEY = "sb_publishable_F3GxW4wPv1nZsDFKn0VWAw_mRTr2zlC";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);

window.supabaseClient = supabaseClient;

console.log("CareerConnect Supabase Connected!");

