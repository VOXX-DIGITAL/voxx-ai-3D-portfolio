// Vercel Serverless Function: returns only public browser configuration.
// Never put a Supabase service-role key in this file or return private secrets.
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  const supabaseUrl = process.env.SUPABASE_URL || '';
  const supabaseAnonKey = process.env.SUPABASE_ANON_KEY || process.env.SUPABASE_PUBLISHABLE_KEY || '';
  if (!supabaseUrl || !supabaseAnonKey) {
    return res.status(500).json({ error: 'Missing required Vercel environment variables.' });
  }
  return res.status(200).json({ supabaseUrl, supabaseAnonKey });
};
