// Base pública do bucket R2 (dimis-releases) e mapa rota -> arquivo.
const R2 = 'https://pub-a518b38f423b44b0be1cff36cab1d5c9.r2.dev/';

export const FILES = {
  'setup': 'dimis-setup.exe',
  'portable': 'dimis-portable.exe',
  'mac-arm64': 'dimis-mac-arm64.dmg',
  'mac-intel': 'dimis-mac-intel.dmg',
  'linux-appimage': 'dimis-linux.AppImage',
  'linux-deb': 'dimis-linux.deb',
};

// Conta o clique (total + por dia) no KV e redireciona para o R2.
// Se o KV não estiver vinculado (ex.: previews) ou falhar, só redireciona.
export async function countAndRedirect(context, key) {
  const file = FILES[key];
  if (!file) return new Response('Not found', { status: 404 });

  const kv = context.env.DIMIS_DOWNLOADS;
  if (kv) {
    const day = new Date().toISOString().slice(0, 10);
    const bump = async (k) => {
      const n = parseInt((await kv.get(k)) || '0', 10);
      await kv.put(k, String(n + 1));
    };
    context.waitUntil(
      Promise.all([bump(`total:${key}`), bump(`day:${day}:${key}`)]).catch(() => {})
    );
  }
  return Response.redirect(R2 + file, 302);
}
