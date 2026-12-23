/* Vercel function: POST /api/riki-voice (see server/voice-handler.mjs for settings and behaviour). */
import { handle } from '../server/voice-handler.mjs';

export default {
  fetch(request) {
    return handle(request, process.env);
  },
};
