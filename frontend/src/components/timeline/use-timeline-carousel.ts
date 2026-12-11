import type { ComputedRef, Ref } from "vue";
import { useCarousel } from "../../composables/use-carousel";
import type { LinkedEvent } from "./types";

interface UseTimelineCarouselOptions {
  viewportEl: Readonly<Ref<HTMLDivElement | null>>;
  events: ComputedRef<LinkedEvent[]>;
  onSelect: (event: LinkedEvent) => void;
}

const MAX_DELTA = 60;

export function useTimelineCarousel({
  viewportEl,
  events,
  onSelect,
}: UseTimelineCarouselOptions) {
  const embla = useCarousel(viewportEl, {
    wheelGestures: false,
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

  let wheelDelta = 0;
  function onWheel(event: WheelEvent) {
    const api = embla.value;
    if (!api || event.ctrlKey || event.deltaY === 0) return;

    // Ignore events outside element viewport
    if (
      !viewportEl.value?.contains(
        document.elementFromPoint(event.clientX, event.clientY),
      )
    ) {
      wheelDelta = 0;
      return;
    }

    const goNext = event.deltaY > 0;
    // Ignore overscroll
    if (goNext && !api.canScrollNext()) return;
    if (!goNext && !api.canScrollPrev()) return;

    event.preventDefault();
    wheelDelta += event.deltaY;

    // Only trigger snap after delta >= MAX_DELTA
    if (Math.abs(wheelDelta) < MAX_DELTA) return;

    if (goNext) {
      api.scrollNext();
    } else {
      api.scrollPrev();
    }
    // Reset for next snap
    wheelDelta = 0;
  }

  function scrollTo(event: LinkedEvent | null | undefined) {
    if (!event || !embla.value) return;

    const index = events.value.findIndex(
      (item) => item.item.id === event.item.id,
    );
    if (index >= 0) embla.value.scrollTo(index);
  }

  return { scrollTo, onWheel };
}
