import type { ModuleDefinition } from 'apostrophe';

// Admin UI assets only; Vite/Tailwind wiring lives in @apostrophecms/vite.
export default {
  options: {
    label: 'Admin UI Tailwind'
  }
} satisfies ModuleDefinition;
