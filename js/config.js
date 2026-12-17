// ============================================================================
// CONFIGURACIÓN DE SUPABASE
// ============================================================================

// Reemplaza con tus credenciales reales de tu proyecto en Supabase
export const SUPABASE_URL = 'https://nzvehkocsfftarzhyoum.supabase.co';
export const SUPABASE_ANON_KEY = 'sb_publishable_bMTLtgg84sPyP-CX0A7nlg_wNA0ytyL';

export function isSupabaseConfigured() {
  return (
    Boolean(SUPABASE_URL) &&
    Boolean(SUPABASE_ANON_KEY) &&
    !SUPABASE_URL.includes('tu-proyecto') &&
    !SUPABASE_ANON_KEY.includes('tu-clave')
  );
}
// URL pública del Worker, configurar antes de publicar. No poner secretos aquí.
export const PE32_WORKER_URL = 'https://pe-andes-security.simoncardi3.workers.dev';
