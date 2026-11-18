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
        class="self-start font-bold uppercase"
        :class="CHIP"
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
          :class="CHIP"
          :style="pairStyle(name)"
        >
          {{ name }}
        </span>
      </div>
      <div
        class="flex flex-col gap-2 rounded-[var(--radius-box)] border-[length:var(--border)] border-[color:var(--color-base-300)] bg-[var(--color-base-200)] p-2"
      >
        <span class="text-xs opacity-70">Email</span>
        <div
          class="border-[length:var(--border)] border-[color:var(--color-base-300)] bg-[var(--color-base-100)] px-2 opacity-80"
          :class="FIELD"
          :style="effects"
        >
          you@example.com
        </div>
        <div class="flex items-center gap-2">
          <span
            class="grid size-[calc(var(--size-selector)*6)] rounded-[var(--radius-selector)] border-[length:var(--border)] border-[color:var(--color-primary)] bg-[var(--color-primary)] place-items-center text-[color:var(--color-primary-content)]"
            :style="effects"
            aria-hidden="true"
          >
            ✓
          </span>
          <button
            class="appearance-none border-[length:var(--border)] border-[color:var(--color-primary)] bg-[var(--color-primary)] px-3 font-semibold text-[color:var(--color-primary-content)]"
            :class="FIELD"
            type="button"
            tabindex="-1"
            :style="effects"
          >
            Button
          </button>
        </div>
        <div class="grid grid-cols-2 gap-1">
          <span
            v-for="name in ['info', 'success', 'warning', 'error']"
            :key="name"
            :class="CHIP"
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

const CHIP =
  'flex items-center h-[calc(var(--size-selector)*6)] px-[calc(var(--size-selector)*3)] rounded-[var(--radius-selector)] border-[length:var(--border)] border-current capitalize';
const FIELD =
  'flex h-[calc(var(--size-field)*10)] items-center rounded-[var(--radius-field)]';

const NOISE = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 200'%3E%3Cfilter id='a'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='1.34' numOctaves='4' stitchTiles='stitch'%3E%3C/feTurbulence%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23a)' opacity='0.2'%3E%3C/rect%3E%3C/svg%3E")`;

const effects = {
  backgroundImage: 'var(--fx-noise)',
  backgroundSize: 'calc(var(--noise) * 100%)',
  boxShadow:
    '0 3px 2px -2px color-mix(in oklab, var(--color-base-content) calc(var(--depth) * 30%), transparent)'
};

const style = computed<Record<string, string>>(() => ({
  ...props.tokens,
  colorScheme: props.scheme,
  // daisyUI supplies this in the frontend; the admin does not load its base layer.
  '--fx-noise': NOISE
}));

function pairStyle(name: string): Record<string, string> {
  return {
    backgroundColor: `var(--color-${name})`,
    color: `var(--color-${name}-content)`,
    ...effects
  };
}
</script>
