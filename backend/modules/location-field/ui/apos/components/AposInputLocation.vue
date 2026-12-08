<template>
  <AposInputWrapper
    :modifiers="modifiers"
    :field="field"
    :error="serverError"
    :uid="uid"
    :display-options="displayOptions"
  >
    <template #body>
      <div class="flex flex-col gap-2">
        <div
          ref="mapEl"
          class="h-72 w-full overflow-hidden rounded border border-border bg-muted"
        />

        <div class="flex items-center justify-between gap-2">
          <p v-if="current" class="m-0 text-sm text-muted-foreground">
            {{ current.lat.toFixed(5) }}, {{ current.lng.toFixed(5) }}
          </p>
          <p v-else class="m-0 text-sm text-muted-foreground">
            Click the map to choose a location.
          </p>
          <button
            v-if="current"
            type="button"
            class="shrink-0 rounded border border-border px-2 py-1 text-sm hover:bg-muted disabled:opacity-50"
            :disabled="readOnly"
            @click="clear"
          >
            Clear
          </button>
        </div>
      </div>
    </template>
  </AposInputWrapper>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, useTemplateRef } from 'vue';
import L from 'leaflet';

interface Location {
  lat: number;
  lng: number;
  zoom: number;
}

const props = defineProps<{
  field: { readOnly?: boolean; disabled?: boolean } & Record<string, unknown>;
  serverError?: string | Record<string, unknown>;
  modifiers?: string[];
  displayOptions?: Record<string, unknown>;
}>();
const model = defineModel<{ data?: string }>({ required: true });

const uid = crypto.randomUUID();
const mapEl = useTemplateRef<HTMLDivElement>('mapEl');
const readOnly = computed(() =>
  Boolean(props.field.readOnly || props.field.disabled)
);

let map: L.Map | null = null;
let marker: L.Marker | null = null;
let resizeObserver: ResizeObserver | null = null;

const markerIcon = L.divIcon({
  className: '',
  html: `<svg xmlns="http://www.w3.org/2000/svg" width="28" height="36" viewBox="0 0 24 36" aria-hidden="true">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 9 12 24 12 24s12-15 12-24c0-6.63-5.37-12-12-12z" fill="var(--a-primary, #2563eb)"/>
    <circle cx="12" cy="12" r="5" fill="white"/>
  </svg>`,
  iconSize: [28, 36],
  iconAnchor: [14, 36]
});

const current = computed<Location | null>({
  get: () => (model.value.data ? JSON.parse(model.value.data) : null),
  set: (value) => {
    model.value = { data: value ? JSON.stringify(value) : '' };
  }
});

function setMarker(value: Location, center = false) {
  if (!map) return;

  if (!marker) {
    marker = L.marker([value.lat, value.lng], {
      icon: markerIcon,
      draggable: !readOnly.value
    }).addTo(map);
    marker.on('dragend', () => {
      const point = marker!.getLatLng();
      current.value = { lat: point.lat, lng: point.lng, zoom: map!.getZoom() };
    });
  } else {
    marker.setLatLng([value.lat, value.lng]);
  }

  if (center) {
    map.setView([value.lat, value.lng], value.zoom);
  }
}

function clear() {
  current.value = null;
  marker?.remove();
  marker = null;
  map?.setView([0, 20], 2);
}

onMounted(() => {
  if (!mapEl.value) return;
  const value = current.value;

  map = L.map(mapEl.value, {
    center: value ? [value.lat, value.lng] : [0, 20],
    zoom: value?.zoom ?? 2
  });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
  }).addTo(map);

  map.on('click', (event) => {
    if (readOnly.value) return;
    const next = {
      lat: event.latlng.lat,
      lng: event.latlng.lng,
      zoom: map!.getZoom()
    };
    current.value = next;
    setMarker(next);
  });

  if (value) setMarker(value);

  resizeObserver = new ResizeObserver(() => map?.invalidateSize());
  resizeObserver.observe(mapEl.value);
});

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
  map?.remove();
});
</script>

<style>
@import 'leaflet/dist/leaflet.css';
</style>
