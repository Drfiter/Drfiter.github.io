// Mismos datos públicos de Supabase que www/config.js. Vacíos = modo demo.
window.WEB_CONFIG = {
  supabaseUrl: '',
  supabaseAnonKey: '',
  // Link de Help! en la App Store (cuando esté publicada).
  appStoreUrl: '',
  urlScheme: 'helpsos',
  mapTiles: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png',
  mapAttribution: '© OpenStreetMap'
};
// Llama a una función de la base de datos (no necesita cuenta).
window.rpc = async (fn, args) => {
  const C = window.WEB_CONFIG;
  const r = await fetch(C.supabaseUrl + '/rest/v1/rpc/' + fn, {
    method: 'POST',
    headers: { apikey: C.supabaseAnonKey, Authorization: 'Bearer ' + C.supabaseAnonKey, 'Content-Type': 'application/json' },
    body: JSON.stringify(args)
  });
  if (!r.ok) throw new Error('HTTP ' + r.status);
  const text = await r.text();
  return text ? JSON.parse(text) : null;
};
window.ES = (navigator.language || 'es').toLowerCase().startsWith('es');
window.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
