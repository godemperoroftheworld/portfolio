<template>
  <AposInputWrapper
    :modifiers="modifiers"
    :field="field"
    :error="serverError"
    :uid="uid"
    :display-options="displayOptions"
  >
    <template #body>
      <div
        v-if="selected"
        class="mb-2 flex items-center gap-2 rounded border border-border bg-muted/50 p-2"
      >
        <Icon :icon="selected" class="size-6 shrink-0" />
        <span class="truncate text-xs text-muted-foreground">
          {{ selected }}
        </span>
      </div>
      <input
        :id="uid"
        v-model="query"
        type="search"
        class="apos-input"
        placeholder="Search icons"
        autocomplete="off"
        :disabled="field.readOnly"
      />
      <div
        class="grid-icon-picker mt-2 grid max-h-64 gap-1 overflow-y-auto rounded border border-border p-1"
      >
        <p
          v-if="status"
          class="col-span-full my-2 text-center text-sm text-muted-foreground"
        >
          {{ status }}
        </p>
        <button
          v-for="icon of icons"
          :key="icon"
          type="button"
          class="flex cursor-pointer flex-col items-center gap-1 rounded border border-transparent p-2 text-foreground transition-colors hover:bg-muted"
          :class="{
            'border-primary bg-primary/25': icon === selected
          }"
          :title="icon"
          :aria-pressed="icon === selected"
          :disabled="field.readOnly"
          @click="value = icon"
        >
          <Icon :icon="icon" class="size-8" />
          <!-- eslint-enable vue/no-v-html -->
          <span
            class="text-center text-xs leading-tight wrap-break-word text-muted-foreground"
          >
            {{ icon }}
          </span>
        </button>
      </div>
    </template>
  </AposInputWrapper>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';
import { Icon } from '@iconify/vue';

const SEARCH_DEBOUNCE_MS = 200;

interface FieldValue {
  data?: string;
  error?: boolean;
}

interface Props {
  field: {
    readOnly?: boolean;
    options?: { sets?: unknown };
  } & Record<string, unknown>;
  serverError?: Record<string, unknown>;
  modifiers?: string[];
  displayOptions?: Record<string, unknown>;
}

const props = defineProps<Props>();
const model = defineModel<FieldValue>({ required: true });

const value = computed({
  get: () => (typeof model.value.data === 'string' ? model.value.data : ''),
  set: (data) => {
    model.value = { data, error: false };
  }
});

const sets = Array.isArray(props.field.options?.sets)
  ? props.field.options.sets.filter(
      (id): id is string => typeof id === 'string'
    )
  : [];

const uid = crypto.randomUUID();
const query = ref('');
const icons = ref<string[]>([]);
const loading = ref(false);
const failed = ref(false);
let timer: ReturnType<typeof setTimeout>;

const selected = computed(() => value.value.trim().toLowerCase());

const status = computed(() => {
  if (loading.value) {
    return 'Loading icons...';
  }
  if (failed.value) {
    return 'Could not load icons.';
  }
  if (!icons.value.length) {
    return 'No icons match your search.';
  }
  return '';
});

async function fetchIcons(): Promise<void> {
  loading.value = true;
  failed.value = false;
  try {
    const qs: Record<string, string> = { q: query.value };
    if (sets.length) {
      qs.sets = sets.join(',');
    }
    const { icons: results } = (await apos.http.get('/api/v1/icons', {
      qs
    })) as { icons: string[] };
    const list = results ?? [];
    if (!query.value && selected.value && !list.includes(selected.value)) {
      list.unshift(selected.value);
    }
    icons.value = list;
  } catch {
    icons.value = [];
    failed.value = true;
  } finally {
    loading.value = false;
  }
}

watch(query, () => {
  window.clearTimeout(timer);
  timer = window.setTimeout(fetchIcons, SEARCH_DEBOUNCE_MS);
});

onMounted(fetchIcons);

onBeforeUnmount(() => window.clearTimeout(timer));
</script>
