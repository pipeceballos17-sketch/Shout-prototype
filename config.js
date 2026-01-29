import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm'

// Replace these with your actual Supabase credentials from the Dashboard
// Settings -> API
const supabaseUrl = 'https://xjufbkskrpxtyxvuaqmf.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InhqdWZia3NrcnB4dHl4dnVhcW1mIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njk1MzI4NDcsImV4cCI6MjA4NTEwODg0N30.eXTnzXsx4NIhZqTEMKHVn1Tn_ZqdRTm5PMpFsDECrEM'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
