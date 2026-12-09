import EmblaCarousel, {
  type EmblaCarouselType,
  type EmblaOptionsType,
  type EmblaPluginType,
} from "embla-carousel";
import { WheelGesturesPlugin } from "embla-carousel-wheel-gestures";
import type { Ref } from "vue";
import { onBeforeUnmount, onMounted, shallowRef } from "vue";

interface UseCarouselOptions {
  options?: EmblaOptionsType;
  onSelect?: (embla: EmblaCarouselType, index: number) => void;
  plugins?: EmblaPluginType[];
  wheelGestures?: boolean;
}

export function createCarousel(
  viewport: HTMLElement,
  {
    options = {},
    onSelect,
    plugins = [],
    wheelGestures = true,
  }: UseCarouselOptions = {},
) {
  const stopDragStart = (event: Event) => event.stopPropagation();

  viewport.addEventListener("touchstart", stopDragStart, { passive: true });
  viewport.addEventListener("mousedown", stopDragStart);

  const embla = EmblaCarousel(viewport, options, [
    ...(wheelGestures
      ? [
          WheelGesturesPlugin({
            forceWheelAxis: options.axis === "y" ? "y" : "x",
            active: options.active,
            breakpoints: options.breakpoints,
          }),
        ]
      : []),
    ...plugins,
  ]);

  embla.on("destroy", () => {
    viewport.removeEventListener("touchstart", stopDragStart);
    viewport.removeEventListener("mousedown", stopDragStart);
  });

  if (onSelect) {
    embla.on("select", () => onSelect(embla, embla.selectedScrollSnap()));
  }

  return embla;
}

export function useCarousel(
  viewportEl: Readonly<Ref<HTMLElement | null>>,
  { options = {}, onSelect, plugins, wheelGestures }: UseCarouselOptions = {},
) {
  const embla = shallowRef<EmblaCarouselType | null>(null);

  onMounted(() => {
    const viewport = viewportEl.value;
    if (viewport) {
      embla.value = createCarousel(viewport, {
        options,
        onSelect,
        plugins,
        wheelGestures,
      });
    }
  });

  onBeforeUnmount(() => {
    embla.value?.destroy();
    embla.value = null;
  });

  return embla;
}
