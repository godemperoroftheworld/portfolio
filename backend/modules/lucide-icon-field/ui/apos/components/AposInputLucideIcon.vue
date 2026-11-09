<template>
  <AposInputWrapper
    :modifiers="modifiers"
    :field="field"
    :error="serverError"
    :uid="uid"
    :display-options="displayOptions"
  >
    <template #body>
      <input
        :id="uid"
        v-model="query"
        type="search"
        class="apos-input"
        placeholder="Search Lucide icons"
        autocomplete="off"
        :disabled="field.readOnly"
      />
      <div
        class="grid-icon-picker mt-2 grid max-h-64 gap-1 overflow-y-auto rounded border border-border p-1"
      >
        <p
          v-if="loading || failed || !icons.length"
          class="col-span-full my-2 text-center text-sm text-muted-foreground"
        >
          {{ status }}
        </p>
        <button
          v-for="icon of icons"
          :key="icon.name"
          type="button"
          class="flex cursor-pointer flex-col items-center gap-1 rounded border border-transparent p-2 text-foreground transition-colors hover:bg-muted"
          :class="{
            'border-primary bg-primary/25': icon.name === value
          }"
          :title="icon.name"
          :aria-pressed="icon.name === value"
          :disabled="field.readOnly"
          @click="value = icon.name"
        >
          <!-- eslint-disable vue/no-v-html -->
          <svg
            :viewBox="`0 0 ${icon.width} ${icon.height}`"
            class="h-7 w-7 fill-none stroke-current"
            v-html="icon.body"
          />
          <!-- eslint-enable vue/no-v-html -->
          <span
            class="text-center text-xs leading-tight wrap-break-word text-muted-foreground"
          >
            {{ icon.name }}
          </span>
        </button>
      </div>
    </template>
  </AposInputWrapper>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from 'vue';

const SEARCH_DEBOUNCE_MS = 200;

interface LucideIcon {
  name: string;
  body: string;
  width: number;
  height: number;
}

interface FieldValue {
  data?: string;
  error?: boolean;
}

interface Props {
  field: { readOnly?: boolean } & Record<string, unknown>;
  serverError?: Record<string, unknown>;
  modifiers?: string[];
  displayOptions?: Record<string, unknown>;
}

defineProps<Props>();
const model = defineModel<FieldValue>({ required: true });

const value = computed({
  get: () => (typeof model.value.data === 'string' ? model.value.data : ''),
  set: (data) => {
    model.value = { data, error: false };
  }
});

const uid = Math.random();
const query = ref('');
const icons = ref<LucideIcon[]>([]);
const loading = ref(false);
const failed = ref(false);
let timer: ReturnType<typeof setTimeout>;

const status = computed(() => {
  if (loading.value) {
    return 'Loading icons...';
  }
  if (failed.value) {
    return 'Could not load icons.';
  }
  return 'No icons match your search.';
});

async function fetchIcons(): Promise<void> {
  loading.value = true;
  failed.value = false;
  try {
    const { icons: results } = await apos.http.get('/api/v1/lucide-icons', {
      qs: { q: query.value }
    });
    icons.value = results ?? [];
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
