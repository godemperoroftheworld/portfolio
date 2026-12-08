<template>
  <AposInputWrapper
    :modifiers="modifiers"
    :field="field"
    :error="effectiveError"
    :uid="uid"
    :display-options="displayOptions"
  >
    <template #body>
      <ComboboxRoot
        v-model="selected"
        :disabled="isDisabled"
        :ignore-filter="true"
        @update:open="onOpen"
      >
        <ComboboxAnchor as-child>
          <div class="relative w-full">
            <ComboboxTrigger as-child>
              <button
                :id="uid"
                type="button"
                class="apos-input apos-input--text flex w-full items-center justify-between gap-2 pr-9 text-left"
                :disabled="isDisabled"
              >
                <span
                  class="truncate"
                  :class="!selected && 'text-muted-foreground'"
                  :style="previewStyle(selected)"
                >
                  {{ selected || field.placeholder || 'Select a Google Font' }}
                </span>
                <AposIndicator
                  icon="menu-down-icon"
                  :icon-size="20"
                  class="shrink-0 opacity-50"
                />
              </button>
            </ComboboxTrigger>
            <button
              v-if="selected && !isDisabled"
              type="button"
              aria-label="Clear font"
              class="absolute top-1/2 right-2 -translate-y-1/2 rounded p-1 text-muted-foreground hover:bg-muted"
              @click.stop.prevent="clear"
            >
              <AposIndicator icon="close-icon" :icon-size="16" />
            </button>
          </div>
        </ComboboxAnchor>

        <ComboboxPortal>
          <ComboboxContent
            position="popper"
            align="start"
            :side-offset="4"
            class="z-[2005] w-(--reka-combobox-trigger-width) overflow-hidden rounded-md border border-border bg-popover text-popover-foreground shadow-md outline-none"
          >
            <ComboboxInput
              v-model="search"
              class="w-full border-0 border-b border-border bg-transparent px-2 py-2 text-sm text-foreground outline-none placeholder:text-muted-foreground"
              placeholder="Search Google Fonts"
            />
            <ComboboxViewport class="max-h-64 overflow-y-auto p-1">
              <p
                v-if="!filtered.length"
                class="px-2 py-2 text-sm text-muted-foreground"
              >
                {{ emptyMessage }}
              </p>
              <ComboboxItem
                v-for="font in filtered"
                :key="font.family"
                :value="font.family"
                class="flex cursor-pointer items-center justify-between gap-2 rounded px-2 py-1.5 text-sm text-foreground data-[highlighted]:bg-muted data-[highlighted]:text-foreground"
              >
                <span class="truncate" :style="previewStyle(font.family)">
                  {{ font.family }}
                </span>
                <span class="flex shrink-0 items-center gap-2">
                  <span
                    v-if="font.category"
                    class="text-xs text-muted-foreground"
                  >
                    {{ font.category }}
                  </span>
                  <ComboboxItemIndicator>
                    <AposIndicator
                      icon="check-bold-icon"
                      :icon-size="16"
                      class="text-primary"
                    />
                  </ComboboxItemIndicator>
                </span>
              </ComboboxItem>
            </ComboboxViewport>
          </ComboboxContent>
        </ComboboxPortal>
      </ComboboxRoot>
      <div
        v-if="selected"
        class="mt-2 rounded-md border border-border bg-muted/30 px-3 py-2"
      >
        <p
          class="mb-1 text-xs font-medium tracking-wide text-muted-foreground uppercase"
        >
          Preview
        </p>
        <p
          class="truncate text-lg text-foreground"
          :style="previewStyle(selected)"
        >
          {{ PREVIEW_TEXT }}
        </p>
      </div>
    </template>
  </AposInputWrapper>
</template>

<script setup lang="ts">
import { computed, ref, watch } from 'vue';
import {
  ComboboxAnchor,
  ComboboxContent,
  ComboboxInput,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxPortal,
  ComboboxRoot,
  ComboboxTrigger,
  ComboboxViewport
} from 'reka-ui';

interface GoogleFont {
  family: string;
  category?: string;
}

interface FieldValue {
  data?: string;
  error?: string | boolean;
  ranValidation?: boolean;
}

interface Props {
  field: {
    readOnly?: boolean;
    disabled?: boolean;
    required?: boolean;
    placeholder?: string;
    monospace?: boolean;
  } & Record<string, unknown>;
  serverError?: string | Record<string, unknown>;
  modifiers?: string[];
  displayOptions?: Record<string, unknown>;
  triggerValidation?: boolean;
}

const props = defineProps<Props>();
const model = defineModel<FieldValue>({ required: true });

const MAX_RESULTS = 100;
const PREVIEW_TEXT = 'The quick brown fox jumps over the lazy dog.';
const previewFontsLoaded = new Set<string>();

const uid = Math.random().toString(36).slice(2, 10);
const search = ref('');
const fonts = ref<GoogleFont[]>([]);
const loading = ref(false);
const loadError = ref('');
const localError = ref<string | false>(false);

const isDisabled = computed(() =>
  Boolean(props.field.readOnly || props.field.disabled)
);

const selected = computed({
  get: () => (typeof model.value.data === 'string' ? model.value.data : ''),
  set: (value) => {
    const data = typeof value === 'string' ? value : '';
    search.value = '';
    emitValue(data);
  }
});

const effectiveError = computed(() => localError.value || props.serverError);

const filtered = computed(() => {
  const available = props.field.monospace
    ? fonts.value.filter((font) => font.category === 'monospace')
    : fonts.value;
  const term = search.value.trim().toLowerCase();
  const matches = term
    ? available.filter((font) => font.family.toLowerCase().includes(term))
    : available;
  return matches.slice(0, MAX_RESULTS);
});

const emptyMessage = computed(() => {
  if (loading.value) {
    return 'Loading fonts…';
  }
  return loadError.value || 'No matching fonts.';
});

function validate(value: string): string | false {
  return !value && props.field.required ? 'required' : false;
}

function emitValue(data = selected.value) {
  localError.value = validate(data);
  model.value = {
    data,
    error: localError.value,
    ranValidation: true
  };
}

function clear() {
  selected.value = '';
}

function previewStyle(family?: string) {
  const name = family?.trim();
  return name
    ? {
        fontFamily: `'${name}', ui-sans-serif, system-ui, sans-serif`
      }
    : undefined;
}

function loadPreviewFonts(families: Array<string | undefined>) {
  if (typeof document === 'undefined') {
    return;
  }

  const pending = new Set<string>();
  for (const family of families) {
    const name = family?.trim();
    if (name && !previewFontsLoaded.has(name.toLowerCase())) {
      pending.add(name);
    }
  }

  if (!pending.size) {
    return;
  }

  for (const name of pending) {
    previewFontsLoaded.add(name.toLowerCase());
  }

  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = `https://fonts.googleapis.com/css2?${[...pending]
    .map((name) => `family=${encodeURIComponent(name).replaceAll('%20', '+')}`)
    .join('&')}&display=swap`;
  document.head.appendChild(link);
}

function onOpen(open: boolean) {
  if (open) {
    search.value = '';
    loadFonts();
  }
}

async function loadFonts() {
  if (loading.value || fonts.value.length) {
    return;
  }
  loadError.value = '';
  loading.value = true;
  try {
    const { fonts: results } = await apos.http.get<{ fonts: GoogleFont[] }>(
      '/api/v1/google-fonts/list',
      { busy: false }
    );
    fonts.value = results ?? [];
  } catch {
    loadError.value = 'Could not load Google Fonts. Try again later.';
  } finally {
    loading.value = false;
  }
}

watch(
  () => props.triggerValidation,
  (value) => {
    if (value) {
      emitValue();
    }
  }
);

watch(
  [filtered, selected],
  ([visibleFonts, family]) => {
    loadPreviewFonts([family, ...visibleFonts.map((font) => font.family)]);
  },
  { immediate: true }
);
</script>
