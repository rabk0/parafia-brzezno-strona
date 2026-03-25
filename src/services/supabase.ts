import { createClient } from '@supabase/supabase-js';

export const supabaseUrl = 'https://yphgdaqwuqwetfzgqlqe.supabase.co';
const supabaseAnonKey =
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlwaGdkYXF3dXF3ZXRmemdxbHFlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTY5MjE4MzMsImV4cCI6MjA3MjQ5NzgzM30.wwF68QGg3R0ZiDHb7akKMeFjO6636p6Nlg_b-us9HJU';

const supabase = createClient(supabaseUrl, supabaseAnonKey);

export default supabase;
