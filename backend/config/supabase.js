const { createClient } = require('@supabase/supabase-js');

const supabaseUrl = process.env.SUPABASE_URL || 'https://demo.supabase.co';
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY || 'demo-service-key';
const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || 'demo-anon-key';

if (supabaseUrl === 'https://demo.supabase.co' || supabaseServiceKey === 'demo-service-key') {
  console.warn('⚠️  Using demo Supabase configuration. Please update your .env files with real credentials.');
}

// Admin client for server-side operations
const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    autoRefreshToken: false,
    persistSession: false
  }
});

// Public client for user operations
const supabase = createClient(supabaseUrl, supabaseAnonKey);

module.exports = {
  supabase,
  supabaseAdmin
};
