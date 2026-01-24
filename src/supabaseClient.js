import { createClient } from "@supabase/supabase-js";

// 🔑 Replace with your own values from Supabase Project Settings > API
const supabaseUrl = "https://fzntxxlmocqexgsjwoam.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZ6bnR4eGxtb2NxZXhnc2p3b2FtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTg4OTgzODUsImV4cCI6MjA3NDQ3NDM4NX0.qQfTtGyVHZRlfM6qAIRS-yJpX9F8ErY99mjH7zXi9Os"; 

export const supabase = createClient(supabaseUrl, supabaseKey);
