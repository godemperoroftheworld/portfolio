import type { ComputedRef, Ref } from "vue";
import { useCarousel } from "../../composables/use-carousel";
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
  const { scrollTo: scrollToIndex } = useCarousel(viewportEl, {
    options: {
      axis: "y",
      align: "center",
      breakpoints: {
        [DESKTOP_QUERY]: { active: false },
      },
    },
    onSelect: (api) => {
      const event = events.value[api.selectedScrollSnap()];
      if (event) onSelect(event);
    },
  });

  function scrollTo(event: LinkedEvent | null | undefined) {
    if (!event) return;

    const index = events.value.findIndex(
      (item) => item.item.id === event.item.id,
    );
    if (index >= 0) scrollToIndex(index);
  }

  return { scrollTo };
}
