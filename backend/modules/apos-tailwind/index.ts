import type { ModuleDefinition } from 'apostrophe';

// This module only ships admin UI assets. The Vite/Tailwind wiring lives in
// modules/@apostrophecms/vite/index.ts.
export default {
  options: {
    label: 'Admin UI Tailwind'
  }
} satisfies ModuleDefinition;
