import type { ModuleDefinition } from 'apostrophe';

export default {
  options: {
    session: {
      secret: process.env.APOS_SESSION_SECRET
    }
  }
} satisfies ModuleDefinition;
