/* Vercel function: GET /api/apollo-schedule (see server/schedule-handler.mjs for settings and behaviour). */
import { handle } from '../server/schedule-handler.mjs';

export default {
  fetch(request) {
    return handle(request, process.env);
  },
};
