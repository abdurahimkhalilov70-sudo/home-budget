import { createClient } from "@supabase/supabase-js"

const supabaseUrl = "https://kwbzebyhveuxmccomcmi.supabase.co"
const supabaseKey = "sb_publishable_fYDcPLz2zWR-dqb9Uyrt1g_f12qO2hM"

export const supabase = createClient(supabaseUrl, supabaseKey)