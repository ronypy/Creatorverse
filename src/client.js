import { createClient } from '@supabase/supabase-js';
const URL = 'https://sahvfeththtjtyzvvdux.supabase.co';
const API_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNhaHZmZXRodGh0anR5enZ2ZHV4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY0MjYyMzAsImV4cCI6MjA3MjAwMjIzMH0.UOKWIJXV7iJu6eiUhoIEsu2OEv-Y5GlZr7GZHHpzW6o';
export const supabase = createClient(URL, API_KEY);
