<script setup lang="ts">
import type { WalineProps } from "@waline/client";
import {
  defineAsyncComponent,
  type DefineComponent,
  onMounted,
  ref,
} from "vue";
import walineCssUrl from "@waline/client/waline.css?url";
import { loadStyle } from "@src/utils/load-style";

interface Props {
  path: string;
}
const { path } = defineProps<Props>();

const Waline = defineAsyncComponent<DefineComponent<WalineProps>>(async () => {
  if (import.meta.env.SSR) {
    return {} as DefineComponent<WalineProps>;
  }
  await loadStyle(walineCssUrl);
  return (await import("@waline/client/component"))
    .Waline as unknown as DefineComponent<WalineProps>;
});

const SERVER_URL = import.meta.env.PUBLIC_WALINE_SERVER_URL;
const TURNSTILE_KEY = import.meta.env.PUBLIC_TURNSTILE_SITE_KEY;

const mounted = ref(false);
onMounted(() => (mounted.value = true));
</script>

<template>
  <div class="min-h-24">
    <Waline
      class="waline"
      v-if="mounted"
      :serverURL="SERVER_URL"
      :turnstileKey="TURNSTILE_KEY"
      :path="path"
      dark="auto"
      :meta="['nick', 'mail']"
    />
  </div>
</template>

<style scoped>
.waline {
  /* Theme & Accent Colors */
  --waline-theme-color: var(--color-primary);
  --waline-active-color: var(--color-primary);

  /* Text & Surface Backgrounds */
  --waline-color: var(--color-base-content);
  --waline-bg-color: var(--color-base-100);
  --waline-bg-color-light: var(--color-base-200);
  --waline-bg-color-hover: var(--color-base-300);

  /* Muted & Disabled States */
  --waline-light-grey: color-mix(
    in oklch,
    var(--color-base-content) 60%,
    transparent
  );
  --waline-dark-grey: color-mix(
    in oklch,
    var(--color-base-content) 80%,
    transparent
  );
  --waline-disable-bg-color: var(--color-base-200);
  --waline-disable-color: color-mix(
    in oklch,
    var(--color-base-content) 40%,
    transparent
  );

  /* Borders, Quote & Code Blocks */
  --waline-border-color: var(--color-base-300);
  --waline-border: var(--border, 1px) solid var(--color-base-300);
  --waline-bq-color: var(--color-base-200);
  --waline-code-bg-color: var(--color-neutral);
  --waline-info-bg-color: var(--color-base-200);
  --waline-info-color: var(--color-base-content);
}

.waline :deep(.wl-captcha-container) {
  margin-right: 1rem;
}
.waline :deep(.wl-panel),
.waline :deep(.wl-card) {
  border-radius: var(--radius-box);
}
.waline :deep(.wl-btn),
.waline :deep(.wl-input) {
  border-radius: var(--radius-field);
}
.waline :deep(.wl-btn.primary) {
  color: var(--color-primary-content);
}
.waline :deep(.wl-comment-actions) {
  display: flex;
  gap: 0.5rem;
}
.waline :deep(.wl-like path[fill="red"]) {
  fill: var(--color-primary) !important;
}
.waline :deep(:is(.wl-browser, .wl-os)) {
  display: none;
}
</style>
