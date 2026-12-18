import { countAndRedirect } from '../_lib.js';

// /download/mac-arm64, /download/linux-deb, ...
// Aliases: /download/mac -> mac-arm64, /download/linux -> linux-appimage
const ALIAS = { mac: 'mac-arm64', linux: 'linux-appimage', '': 'setup' };

export const onRequest = (ctx) => {
  const t = [].concat(ctx.params.target || []).join('/');
  return countAndRedirect(ctx, ALIAS[t] || t);
};
