<template>
  <div
    class="overflow-hidden rounded-[var(--radius-box)] border-[length:var(--border)] border-[color:var(--color-base-300)] bg-[var(--color-base-100)] text-xs text-[color:var(--color-base-content)]"
    :style="style"
  >
    <div
      class="flex items-center gap-3 border-b-[length:var(--border)] border-[color:var(--color-base-300)] bg-[var(--color-base-200)] px-3 py-2"
    >
      <strong class="mr-auto text-sm">Acme</strong>
      <span>Home</span>
      <span>About</span>
      <span>Contact</span>
    </div>
    <div class="flex flex-col gap-2 p-3">
      <span
        class="self-start rounded-[var(--radius-selector)] px-2 py-0.5 text-xs font-bold uppercase"
        :style="pairStyle('neutral')"
      >
        New
      </span>
      <p class="m-0 text-base font-semibold">Ship a better site</p>
      <p class="m-0 text-xs opacity-75">
        A live preview of the selected tokens.
      </p>
      <div class="flex flex-wrap gap-1">
        <span
          v-for="name in ['primary', 'secondary', 'accent']"
          :key="name"
          class="rounded-[var(--radius-field)] px-2 py-1 text-xs font-semibold capitalize"
          style="box-shadow: var(--preview-shadow)"
          :style="pairStyle(name)"
        >
          {{ name }}
        </span>
      </div>
      <div
        class="flex flex-col gap-2 rounded-[var(--radius-box)] border-[length:var(--border)] border-[color:var(--color-base-300)] bg-[var(--color-base-200)] p-2"
        style="box-shadow: var(--preview-shadow)"
      >
        <span class="text-xs opacity-70">Email</span>
        <div
          class="rounded-[var(--radius-field)] border-[length:var(--border)] border-[color:var(--color-base-300)] bg-[var(--color-base-100)] px-2 py-1 text-xs opacity-80"
        >
          you@example.com
        </div>
        <div class="grid grid-cols-2 gap-1">
          <span
            v-for="name in ['info', 'success', 'warning', 'error']"
            :key="name"
            class="rounded-[var(--radius-box)] px-2 py-0.5 text-xs font-semibold capitalize"
            :style="pairStyle(name)"
          >
            {{ name }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  tokens: Record<string, string>;
  scheme: 'light' | 'dark';
}

const props = defineProps<Props>();

const style = computed<Record<string, string>>(() => ({
  ...props.tokens,
  colorScheme: props.scheme,
  '--preview-shadow': `0 calc(${props.tokens['--depth'] ?? '1'} * 2px) 0 rgb(0 0 0 / 12%)`
}));

function pairStyle(name: string): Record<string, string> {
  return {
    backgroundColor: `var(--color-${name})`,
    color: `var(--color-${name}-content)`
  };
}
</script>
