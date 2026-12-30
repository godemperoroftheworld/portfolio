import type { Map as MapLibreMap } from "maplibre-gl";
import type { ComputedRef, Ref } from "vue";
import { h, onBeforeUnmount, onMounted, render, shallowRef } from "vue";
import maplibreCssUrl from "maplibre-gl/dist/maplibre-gl.css?url";
import workerUrl from "maplibre-gl/dist/maplibre-gl-worker.mjs?url";
import { loadStyle } from "@src/utils/load-style";
import type { LinkedEvent } from "./types";

interface UseTimelineMapOptions {
  mapEl: Readonly<Ref<HTMLDivElement | null>>;
  events: ComputedRef<LinkedEvent[]>;
  styleUrl?: string;
  onSelect: (event: LinkedEvent) => void;
}

export function useTimelineMap({
  mapEl,
  events,
  styleUrl,
  onSelect,
}: UseTimelineMapOptions) {
  const map = shallowRef<MapLibreMap | null>(null);

  function createPin() {
    const container = document.createElement("div");

    render(
      h("img", {
        src: "/images/pin.png",
        alt: "",
        width: 108,
        height: 143,
        class: "w-10 aspect-108/143 cursor-pointer",
        tabindex: -1,
        "aria-hidden": "true",
      }),
      container,
    );

    return container.firstElementChild as HTMLImageElement | null;
  }

  function flyTo(event: LinkedEvent) {
    if (!event.item.location) return;

    map.value?.flyTo({
      center: [event.item.location.lng, event.item.location.lat],
      zoom: 12,
    });
  }

  onMounted(async () => {
    if (import.meta.env.SSR) return;

    const container = mapEl.value;
    if (!container || !styleUrl) return;

    await loadStyle(maplibreCssUrl);
    const { AttributionControl, LngLatBounds, Map, Marker, setWorkerUrl } =
      await import("maplibre-gl");
    setWorkerUrl(workerUrl);

    if (!container.isConnected) return;

    map.value = new Map({
      container,
      style: styleUrl,
      center: [0, 0],
      zoom: 2,
      rollEnabled: false,
      pitchWithRotate: false,
      touchPitch: false,
      dragRotate: false,
      touchZoomRotate: false,
      attributionControl: false,
    });
    map.value.addControl(
      new AttributionControl({ compact: true }),
      "top-right",
    );
    const collapseAttrib = () =>
      container
        .querySelector(".maplibregl-ctrl-attrib")!
        .classList.remove("maplibregl-compact-show");
    map.value.on("sourcedata", collapseAttrib);

    const bounds = new LngLatBounds();

    for (const event of events.value) {
      if (!event.item.location) continue;

      const point: [number, number] = [
        event.item.location.lng,
        event.item.location.lat,
      ];
      bounds.extend(point);

      const pin = createPin();
      if (!pin) continue;

      new Marker({ element: pin, anchor: "bottom" })
        .setLngLat(point)
        .addTo(map.value)
        .on("click", () => onSelect(event));
    }

    if (!bounds.isEmpty()) {
      map.value.fitBounds(bounds, { padding: 32, maxZoom: 12 });
    }

    const firstEvent = events.value[0];
    if (firstEvent) onSelect(firstEvent);
  });

  onBeforeUnmount(() => {
    map.value?.remove();
    map.value = null;
  });

  return { map, flyTo };
}
