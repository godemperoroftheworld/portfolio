import EmblaCarousel, {
  type EmblaCarouselType,
  type EmblaOptionsType,
} from "embla-carousel";
import type { Ref } from "vue";
import { onBeforeUnmount, onMounted, shallowRef } from "vue";

interface UseCarouselOptions {
  options?: EmblaOptionsType;
  onSelect?: (embla: EmblaCarouselType, index: number) => void;
}

export function useCarousel(
  viewportEl: Readonly<Ref<HTMLElement | null>>,
  { options = {}, onSelect }: UseCarouselOptions = {},
) {
  const embla = shallowRef<EmblaCarouselType | null>(null);

  onMounted(() => {
    const viewport = viewportEl.value;
    if (!viewport) return;

    const api = EmblaCarousel(viewport, options);

    if (onSelect) {
      api.on("select", () => onSelect(api, api.selectedScrollSnap()));
    }

    embla.value = api;
  });

  onBeforeUnmount(() => {
    embla.value?.destroy();
    embla.value = null;
  });

  function scrollTo(index: number) {
    embla.value?.scrollTo(index);
  }

  return { embla, scrollTo };
}
