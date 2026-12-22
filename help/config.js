// Mismos datos públicos de Supabase que www/config.js. Vacíos = modo demo.
window.WEB_CONFIG = {
  supabaseUrl: 'https://vmklwhdadhpjiypynqgm.supabase.co',
  supabaseAnonKey: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZta2x3aGRhZGhwaml5cHlucWdtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTYxMDU5NzYsImV4cCI6MjExMTY4MTk3Nn0.5vLPoRyJDReck_JivfBJNl_VLb4vk3Htxkq7kGn_V3s',
  // Link de Help! en la App Store (cuando esté publicada).
  appStoreUrl: '',
  urlScheme: 'helpsos',
  // Nombre de usuario del bot de Telegram, sin @ (vacío = no se muestra el botón de Telegram).
  telegramBot: '',
  // Mapa de OpenFreeMap (igual que www/config.js).
  mapStyle: 'https://tiles.openfreemap.org/styles/liberty',
  mapAttribution: '<a href="https://openfreemap.org" target="_blank">OpenFreeMap</a> © <a href="https://www.openmaptiles.org/" target="_blank">OpenMapTiles</a> · © <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a>'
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
