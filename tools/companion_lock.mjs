#!/usr/bin/env node
/* Locks Gabai's figure for the open code of the site (see server/companion-key.mjs).

     node tools/companion_lock.mjs <gabai.glb> <key file>

   Writes maslul/companions/gabai.bin: 12 bytes of nonce, then the figure under AES-256-GCM with its 16-byte seal.
   The key file is made when it does not exist (readable by its owner only) and is used again when it does. It must stay
   outside the repository: its content goes to COMPANION_KEY in the settings of the Vercel project, and nowhere else. */
import { createCipheriv, randomBytes } from 'node:crypto';
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

export function lock(bytes, key) {
  const iv = randomBytes(12), c = createCipheriv('aes-256-gcm', Buffer.from(key, 'base64url'), iv);
  return Buffer.concat([iv, c.update(bytes), c.final(), c.getAuthTag()]);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const [glb, keyFile] = process.argv.slice(2), root = fileURLToPath(new URL('..', import.meta.url));
  if (!glb || !keyFile) { console.error('node tools/companion_lock.mjs <gabai.glb> <key file>'); process.exit(2); }
  if (!relative(root, resolve(keyFile)).startsWith('..')) { console.error('the key file must be outside the repository'); process.exit(2); }
  if (!existsSync(keyFile)) writeFileSync(keyFile, randomBytes(32).toString('base64url'), { mode: 0o600 });
  const out = lock(readFileSync(glb), readFileSync(keyFile, 'utf8').trim());
  writeFileSync(root + 'maslul/companions/gabai.bin', out);
  console.log('maslul/companions/gabai.bin: ' + out.length + ' bytes');
}
