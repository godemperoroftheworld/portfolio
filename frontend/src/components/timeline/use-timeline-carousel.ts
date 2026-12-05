import EmblaCarousel, { type EmblaCarouselType } from "embla-carousel";
import type { ComputedRef, Ref } from "vue";
import { onBeforeUnmount, onMounted, watch } from "vue";
import type { LinkedEvent } from "./types";

const DESKTOP_QUERY = "(min-width: 48rem)";

interface UseTimelineCarouselOptions {
  viewportEl: Readonly<Ref<HTMLDivElement | null>>;
  events: ComputedRef<LinkedEvent[]>;
  activeEvent: Ref<LinkedEvent | null>;
  onSelect: (event: LinkedEvent) => void;
}

export function useTimelineCarousel({
  viewportEl,
  events,
  activeEvent,
  onSelect,
}: UseTimelineCarouselOptions) {
  let embla: EmblaCarouselType | null = null;

  onMounted(() => {
    const viewport = viewportEl.value;
    if (!viewport) return;

    embla = EmblaCarousel(viewport, {
      axis: "y",
      align: "center",
      breakpoints: {
        [DESKTOP_QUERY]: { active: false },
      },
    });

    embla.on("select", () => {
      const event = events.value[embla?.selectedScrollSnap() ?? -1];
      if (event) onSelect(event);
    });
  });

  watch(activeEvent, (event) => {
    const index = event
      ? events.value.findIndex((item) => item.item.id === event.item.id)
      : -1;
    if (index >= 0) embla?.scrollTo(index);
  });

  onBeforeUnmount(() => {
    embla?.destroy();
    embla = null;
  });
}
