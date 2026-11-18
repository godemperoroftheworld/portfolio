<template>
  <AposInputWrapper
    class="min-w-full"
    :modifiers="modifiers"
    :field="field"
    :error="serverError"
    :uid="uid"
    :display-options="displayOptions"
  >
    <template #body>
      <div class="flex flex-col gap-3">
        <p
          v-if="status === 'loading'"
          class="m-0 flex items-center gap-2 py-4 text-sm text-muted-foreground"
        >
          <AposSpinner />
          Loading theme presets…
        </p>

        <div
          v-else-if="status === 'error'"
          class="flex flex-col items-start gap-2 py-4"
        >
          <p class="m-0 text-sm text-error">
            Could not load theme presets from the server.
          </p>
          <button type="button" :class="BUTTON_CLASS" @click="loadPresets">
            Try again
          </button>
        </div>

        <template v-else-if="draft">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div
              class="inline-flex rounded-md border border-border bg-muted p-0.5"
              role="group"
              aria-label="Theme mode"
            >
              <button
                v-for="item in MODES"
                :key="item"
                type="button"
                :aria-pressed="mode === item"
                :class="[
                  'rounded px-3 py-1 text-xs text-foreground',
                  mode === item && 'bg-popover font-semibold shadow-sm'
                ]"
                @click="mode = item"
              >
                {{ capitalize(item) }}
              </button>
            </div>

            <div class="flex flex-wrap items-center gap-1.5">
              <select
                v-model="presetId"
                class="max-w-44"
                :class="SELECT_CLASS"
                aria-label="Theme preset"
                :disabled="readOnly"
                @change="applyPreset($event.target!.value)"
              >
                <option value="">Preset…</option>
                <option
                  v-for="preset in availablePresets"
                  :key="preset.id"
                  :value="preset.id"
                >
                  {{ preset.label }}
                </option>
              </select>
              <button
                type="button"
                :class="BUTTON_CLASS"
                :disabled="readOnly"
                @click="resetMode"
              >
                Reset {{ mode }}
              </button>
              <button
                type="button"
                :class="BUTTON_CLASS"
                :disabled="readOnly || !model.data"
                @click="clear"
              >
                Use daisyUI defaults
              </button>
            </div>
          </div>

          <p v-if="parseWarning" class="m-0 text-sm text-warning">
            The saved theme could not be read. Showing the daisyUI defaults.
          </p>
          <p v-else-if="!model.data" class="m-0 text-sm text-muted-foreground">
            Using the built-in daisyUI light and dark themes. Change a value to
            create a custom theme.
          </p>

          <div class="grid items-start gap-5 lg:grid-cols-2">
            <div class="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <section
                v-for="group in COLOR_GROUPS"
                :key="group.label"
                class="min-w-0"
              >
                <h3 :class="HEADING_CLASS">
                  {{ group.label }}
                </h3>
                <div class="flex flex-col gap-1.5">
                  <div
                    v-for="key in group.keys"
                    :key="key"
                    class="flex items-center gap-1.5"
                  >
                    <label
                      class="w-16 shrink-0 truncate text-xs text-foreground"
                      :for="inputId(key)"
                    >
                      {{ tokenLabel(key) }}
                    </label>
                    <span
                      class="h-7 w-7 shrink-0 rounded border border-border"
                      :style="{ backgroundColor: current[key] }"
                    />
                    <input
                      :id="inputId(key)"
                      type="text"
                      :class="[
                        INPUT_CLASS,
                        !isValidColor(current[key]) && 'border-error'
                      ]"
                      :value="current[key]"
                      :disabled="readOnly"
                      spellcheck="false"
                      autocomplete="off"
                      @input="setToken(key, $event.target!.value)"
                    />
                  </div>
                </div>
              </section>

              <section class="min-w-0">
                <h3 :class="HEADING_CLASS">Shape & effects</h3>
                <div class="flex flex-col gap-1.5">
                  <label
                    v-for="control in SHAPE_CONTROLS"
                    :key="control.key"
                    class="flex items-center justify-between gap-2 text-xs text-foreground"
                  >
                    <span>{{ control.label }}</span>
                    <select
                      class="max-w-28"
                      :class="SELECT_CLASS"
                      :value="current[control.key]"
                      :disabled="readOnly"
                      @change="setToken(control.key, $event.target!.value)"
                    >
                      <option
                        v-for="option in control.options"
                        :key="option.value"
                        :value="option.value"
                      >
                        {{ option.label }}
                      </option>
                    </select>
                  </label>
                </div>
              </section>
            </div>

            <div class="min-w-0 lg:sticky lg:top-2">
              <h3 :class="HEADING_CLASS">Preview — {{ capitalize(mode) }}</h3>
              <AposThemePreview :tokens="previewTokens" :scheme="mode" />
            </div>
          </div>
        </template>
      </div>
    </template>
  </AposInputWrapper>
</template>

<script setup lang="ts">
import { computed, onMounted, ref, watch } from 'vue';
import AposThemePreview from './AposThemePreview.vue';

declare const apos: {
  http: {
    get<T = unknown>(
      url: string,
      options?: Record<string, unknown>
    ): Promise<T>;
  };
};

type Mode = 'light' | 'dark';
type ThemeMode = Record<string, string>;

interface SiteTheme {
  light: ThemeMode;
  dark: ThemeMode;
}

interface ThemePreset {
  id: string;
  label: string;
  scheme: Mode;
  tokens: ThemeMode;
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
  } & Record<string, unknown>;
  serverError?: string | Record<string, unknown>;
  modifiers?: string[];
  displayOptions?: Record<string, unknown>;
}

const props = defineProps<Props>();
const model = defineModel<FieldValue>({ required: true });

const MODES: Mode[] = ['light', 'dark'];

const COLOR_GROUPS = [
  ['Base', ['base-100', 'base-200', 'base-300', 'base-content']],
  ['Primary', ['primary', 'primary-content']],
  ['Secondary', ['secondary', 'secondary-content']],
  ['Accent', ['accent', 'accent-content']],
  ['Neutral', ['neutral', 'neutral-content']],
  ['Info', ['info', 'info-content']],
  ['Success', ['success', 'success-content']],
  ['Warning', ['warning', 'warning-content']],
  ['Error', ['error', 'error-content']]
].map(([label, tokens]) => ({
  label,
  keys: (tokens as string[]).map((token) => `--color-${token}`)
}));

const COLOR_KEYS = COLOR_GROUPS.flatMap((group) => group.keys);
const SHAPE_KEYS = [
  '--radius-selector',
  '--radius-field',
  '--radius-box',
  '--size-selector',
  '--size-field',
  '--border',
  '--depth',
  '--noise'
];
const ALL_KEYS = new Set([...COLOR_KEYS, ...SHAPE_KEYS]);

const RADIUS_OPTIONS = [
  { value: '0rem', label: '0' },
  { value: '0.125rem', label: '2px' },
  { value: '0.25rem', label: '4px' },
  { value: '0.5rem', label: '8px' },
  { value: '1rem', label: '16px' }
];
const SIZE_OPTIONS = [
  { value: '0.1875rem', label: '6px' },
  { value: '0.25rem', label: '8px' },
  { value: '0.3125rem', label: '10px' }
];
const BORDER_OPTIONS = ['0.5px', '1px', '2px'].map((value) => ({
  value,
  label: value
}));
const FLAG_OPTIONS = [
  { value: '0', label: 'Off' },
  { value: '1', label: 'On' }
];

const SHAPE_CONTROLS = [
  { key: '--radius-box', label: 'Box radius', options: RADIUS_OPTIONS },
  { key: '--radius-field', label: 'Field radius', options: RADIUS_OPTIONS },
  {
    key: '--radius-selector',
    label: 'Selector radius',
    options: RADIUS_OPTIONS
  },
  { key: '--size-field', label: 'Field size', options: SIZE_OPTIONS },
  { key: '--size-selector', label: 'Selector size', options: SIZE_OPTIONS },
  { key: '--border', label: 'Border width', options: BORDER_OPTIONS },
  { key: '--depth', label: 'Depth effect', options: FLAG_OPTIONS },
  { key: '--noise', label: 'Noise effect', options: FLAG_OPTIONS }
];

const BUTTON_CLASS =
  'rounded border border-border bg-popover px-2.5 py-1 text-xs text-foreground hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50';
const INPUT_CLASS =
  'min-w-0 flex-1 rounded border border-border bg-popover px-1.5 py-1 font-mono text-xs text-foreground';
const SELECT_CLASS =
  'rounded border border-border bg-popover px-2 py-1 text-xs text-foreground';
const HEADING_CLASS =
  'mb-1.5 mt-0 text-xs font-bold uppercase tracking-wider text-muted-foreground';

const uid = Math.random().toString(36).slice(2, 10);
const mode = ref<Mode>('light');
const status = ref<'loading' | 'ready' | 'error'>('loading');
const draft = ref<SiteTheme | null>(null);
const defaults = ref<SiteTheme | null>(null);
const presets = ref<ThemePreset[]>([]);
const presetId = ref('');
const parseWarning = ref(false);

const readOnly = computed(() => props.field.readOnly || props.field.disabled);
const current = computed<ThemeMode>(() => draft.value?.[mode.value] ?? {});
const availablePresets = computed(() =>
  presets.value.filter((preset) => preset.scheme === mode.value)
);
const previewTokens = computed<ThemeMode>(() => ({
  ...(defaults.value?.[mode.value] ?? {}),
  ...current.value
}));

function capitalize(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

function tokenLabel(key: string): string {
  const name = key.slice(8);
  if (name.endsWith('-content')) {
    return 'Content';
  }
  return name.startsWith('base-') ? name.slice(5) : capitalize(name);
}

function inputId(key: string): string {
  return `${uid}-${mode.value}-${key.slice(2)}`;
}

function isValidColor(value = ''): boolean {
  return !value || typeof CSS === 'undefined' || CSS.supports('color', value);
}

function readMode(value: unknown): ThemeMode {
  if (!value || typeof value !== 'object' || Array.isArray(value)) {
    return {};
  }

  const result: ThemeMode = {};
  for (const [key, raw] of Object.entries(value)) {
    if (typeof raw !== 'string' || !ALL_KEYS.has(key)) {
      continue;
    }
    const trimmed = raw.trim();
    if (trimmed) {
      result[key] = trimmed;
    }
  }
  return result;
}

function serialize(theme: SiteTheme): string {
  return Object.keys(theme.light).length || Object.keys(theme.dark).length
    ? JSON.stringify(theme)
    : '';
}

function initDraft() {
  parseWarning.value = false;
  let stored: Record<string, unknown> = {};

  if (model.value.data) {
    try {
      const parsed = JSON.parse(model.value.data);
      if (parsed && typeof parsed === 'object' && !Array.isArray(parsed)) {
        stored = parsed as Record<string, unknown>;
      } else {
        parseWarning.value = true;
      }
    } catch {
      parseWarning.value = true;
    }
  }

  draft.value = {
    light: readMode(stored.light),
    dark: readMode(stored.dark)
  };
}

function emitTheme() {
  if (!draft.value) {
    return;
  }
  parseWarning.value = false;
  model.value = {
    data: serialize(draft.value),
    error: false,
    ranValidation: true
  };
}

function setToken(key: string, value: string) {
  if (!draft.value || readOnly.value) {
    return;
  }
  const tokens = draft.value[mode.value];
  const trimmed = value.trim();
  if (trimmed) {
    tokens[key] = trimmed;
  } else {
    delete tokens[key];
  }
  presetId.value = '';
  emitTheme();
}

function applyPreset(id: string) {
  presetId.value = id;
  const preset = availablePresets.value.find((item) => item.id === id);
  if (!preset || !draft.value || readOnly.value) {
    return;
  }
  draft.value[mode.value] = { ...preset.tokens };
  emitTheme();
}

function resetMode() {
  if (!draft.value || readOnly.value) {
    return;
  }
  draft.value[mode.value] = {};
  presetId.value = '';
  emitTheme();
}

function clear() {
  if (readOnly.value) {
    return;
  }
  draft.value = { light: {}, dark: {} };
  presetId.value = '';
  parseWarning.value = false;
  model.value = { data: '', error: false, ranValidation: true };
}

async function loadPresets() {
  status.value = 'loading';
  try {
    const response = await apos.http.get<{
      defaults: SiteTheme;
      presets: ThemePreset[];
    }>('/api/v1/theme-editor/presets', { busy: false });
    defaults.value = response.defaults;
    presets.value = response.presets ?? [];
    initDraft();
    status.value = 'ready';
  } catch {
    status.value = 'error';
  }
}

watch(mode, () => {
  presetId.value = '';
});

watch(
  () => model.value.data,
  (value) => {
    if (
      defaults.value &&
      value !== (draft.value ? serialize(draft.value) : '')
    ) {
      initDraft();
    }
  }
);

onMounted(loadPresets);
</script>
