'use strict';
module.exports = (req, res) => {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method !== 'GET') { res.setHeader('Allow', 'GET'); res.statusCode = 405; return res.end(JSON.stringify({ ok: false, error: 'Method not allowed' })); }
  res.statusCode = 200;
  res.end(JSON.stringify({ ok: true, service: 'VOXX DIGITAL', portal: 'configured-by-environment', timestamp: new Date().toISOString() }));
};
