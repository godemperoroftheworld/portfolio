import type { ComputedRef, Ref } from "vue";
import { useCarousel } from "../../composables/use-carousel";
import type { LinkedEvent } from "./types";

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
  const embla = useCarousel(viewportEl, {
    options: {
      axis: "y",
      align: "center",
      skipSnaps: false,
      dragFree: false,
      duration: 18,
    },
    onSelect: (api) => {
      const event = events.value[api.selectedScrollSnap()];
      if (event) onSelect(event);
    },
  });

  function scrollTo(event: LinkedEvent | null | undefined) {
    if (!event || !embla.value) return;

    const index = events.value.findIndex(
      (item) => item.item.id === event.item.id,
    );
    if (index >= 0) embla.value.scrollTo(index);
  }

  return { scrollTo };
}
