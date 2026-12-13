<template>
  <div class="size-full flex flex-wrap gap-6 sm:gap-8 lg:gap-12">
    <div
      class="flex-2 relative max-h-full max-w-3xl min-w-xs sm:min-w-sm mt-3 hover:-translate-y-1 transition-transform duration-300 enable-trig animate-zoom-in animate-delay-150"
    >
      <h2
        class="card-title cutout cutout-ribbon absolute text-nowrap -translate-1/2 left-1/2 top-0 bg-primary z-2 px-4! text-primary-content"
      >
        History
      </h2>
      <div class="h-full cutout cutout-border cutout-lg cutout-border-primary">
        <div
          ref="mapEl"
          class="size-full bg-base-200 skeleton aspect-video md:aspect-square relative"
        >
          <div
            v-if="activeEvent?.item"
            class="absolute z-2 w-full bg-base-200 p-4 md:p-6 max-md:pt-8 border-t border-t-primary bottom-0 flex items-end justify-between gap-2 animate-slide-in-bottom animate-slide-distance-[100%] animate-duration-300"
          >
            <button
              class="md:hidden btn btn-ghost btn-sm pt-2 absolute transition-transform top-0 left-1/2 -translate-x-1/2"
              @click="isExpanded = !isExpanded"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="size-8 text-primary transition-transform duration-300"
                :class="{ 'rotate-180': !isExpanded }"
                aria-hidden="true"
                focusable="false"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </button>
            <div
              class="cutout cutout-border cutout-sm has-[:disabled]:cutout-border-primary/70"
            >
              <button
                class="btn shrink-0 text-nowrap disabled:cursor-not-allowed disabled:border-0! disabled:bg-base-300!"
                :disabled="!activeEvent.prev"
                @click="selectEvent(activeEvent.prev)"
              >
                << Back
              </button>
            </div>
            <span
              class="font-body text-center text-[0.9375rem] my-auto"
              :class="{
                'max-md:overflow-hidden max-md:text-nowrap max-md:text-ellipsis':
                  !isExpanded,
              }"
            >
              {{ activeEvent.item.description || "—" }}
            </span>
            <div
              class="cutout cutout-border cutout-sm has-[:disabled]:cutout-border-primary/70"
            >
              <button
                class="btn shrink-0 text-nowrap disabled:cursor-not-allowed disabled:border-0! disabled:bg-base-300!"
                :disabled="!activeEvent.next"
                @click="selectEvent(activeEvent.next)"
              >
                Next >>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
    <div
      ref="carouselEl"
      class="flex flex-1 max-h-[calc(100%-4rem)] border-l border-l-primary pl-6 sm:pl-8 max-md:py-12 py-8 min-w-3xs max-w-xs box-content max-lg:mx-auto overflow-clip [overflow-clip-margin:16px] mask-b-from-80% mask-t-from-95% max-md:mask-size-[calc(100%+32px)_calc(100%+32px)] mask-size-[calc(100%+32px)_100%] max-md:mask-[-16px_-16px] mask-[-16px_0px] mask-no-repeat mask-no-clip justify-center enable-trig animate-fade-in-right animate-delay-250"
      role="region"
      aria-roledescription="carousel"
      aria-label="Timeline events"
      @wheel="onWheel"
    >
      <div class="w-full flex flex-col gap-4 h-64">
        <div
          v-for="event in events"
          :key="event.item.id"
          class="group relative cursor-pointer"
          :data-active="isActive(event.item) || undefined"
          role="button"
          tabindex="0"
          @click="selectEvent(event)"
          @keydown.enter.prevent="selectEvent(event)"
          @keydown.space.prevent="selectEvent(event)"
        >
          <div
            class="group-data-active:scale-110 absolute -left-6 sm:-left-8 -ml-px -translate-x-1/2 top-11 -translate-y-1/2 border border-primary size-4 bg-base-100 rotate-45 group-hover:scale-120! transition-transform duration-300"
          />
          <div
            class="md:group-data-active:translate-x-2 max-md:group-data-active:scale-103 max-md:not-group-data-active:opacity-75 cutout cutout-border cutout-md cutout-border-primary md:group-hover:translate-x-2 transition-all duration-300"
          >
            <div class="card card-sm bg-base-200">
              <div class="card-body">
                <div class="card-content flex flex-row gap-4">
                  <div class="size-6 shrink-0">
                    <svg
                      v-if="event.item.icon"
                      v-bind="event.item.icon.attributes"
                      v-html="event.item.icon.body"
                      class="size-full group-hover:scale-105 duration-300"
                      aria-hidden="true"
                      focusable="false"
                    />
                  </div>
                  <div class="flex flex-col">
                    <span
                      class="group-data-active:text-primary uppercase font-heading text-lg group-hover:scale-105 duration-300"
                    >
                      {{ event.item.title }}
                    </span>
                    <span class="text-base-content/50 italic text-base">
                      {{ event.item.dateLabel }}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, ref, useTemplateRef, watch } from "vue";
import { toLinked } from "@src/utils/list.ts";
import type { LinkedEvent, TimelineEvent } from "./types";
import { useTimelineCarousel } from "./use-timeline-carousel";
import { useTimelineMap } from "./use-timeline-map";

const props = defineProps<{
  events?: TimelineEvent[];
  styleUrl?: string;
}>();

const mapEl = useTemplateRef<HTMLDivElement>("mapEl");
const carouselEl = useTemplateRef<HTMLDivElement>("carouselEl");

const events = computed(() => toLinked(props.events ?? []));
const activeEvent = ref<LinkedEvent | null>(null);
const isExpanded = ref(false);

const { flyTo } = useTimelineMap({
  mapEl,
  events,
  styleUrl: props.styleUrl,
  onSelect: selectEvent,
});

const { scrollTo, onWheel } = useTimelineCarousel({
  viewportEl: carouselEl,
  events,
  onSelect: (event) => {
    activeEvent.value = event;
  },
});

watch(activeEvent, (event) => {
  if (!event) return;

  isExpanded.value = false;
  flyTo(event);
});

function selectEvent(event: LinkedEvent | null | undefined) {
  if (!event) return;

  activeEvent.value = event;
  isExpanded.value = false;
  scrollTo(event);
}

function isActive(event: TimelineEvent) {
  return activeEvent.value?.item.id === event.id;
}
</script>
