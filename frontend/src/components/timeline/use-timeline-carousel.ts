import EmblaCarousel, { type EmblaCarouselType } from "embla-carousel";
import type { ComputedRef, Ref } from "vue";
import { onBeforeUnmount, onMounted } from "vue";
import type { LinkedEvent } from "./types";

const DESKTOP_QUERY = "(min-width: 48rem)";

interface UseTimelineCarouselOptions {
  viewportEl: Readonly<Ref<HTMLDivElement | null>>;
  events: ComputedRef<LinkedEvent[]>;
  onSelect: (event: LinkedEvent) => void;
}

export function useTimelineCarousel({
  viewportEl,
  events,
  onSelect,
}: UseTimelineCarouselOptions) {
  let embla: EmblaCarouselType | null = null;

  function scrollTo(event: LinkedEvent | null | undefined) {
    if (!event || !embla) return;

    const index = events.value.findIndex(
      (item) => item.item.id === event.item.id,
    );
    if (index >= 0) embla.scrollTo(index);
  }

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

  onBeforeUnmount(() => {
    embla?.destroy();
    embla = null;
  });

  return { scrollTo };
}
