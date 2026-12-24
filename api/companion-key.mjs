/* Vercel function: GET /api/companion-key (see server/companion-key.mjs for settings and behaviour). */
import { handle } from '../server/companion-key.mjs';

export default {
  fetch(request) {
    return handle(request, process.env);
  },
};
