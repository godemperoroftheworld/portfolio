<template>
  <div class="w-full flex flex-wrap gap-6 sm:gap-8 lg:gap-12">
    <div
      class="flex-2 relative cutout cutout-border max-w-3xl cutout-lg cutout-border-primary hover:-translate-y-1 transition-transform duration-300 min-w-sm"
    >
      <div
        ref="mapEl"
        class="size-full bg-base-200 skeleton aspect-video md:aspect-square relative"
      >
        <div
          v-if="activeEvent?.item"
          class="absolute z-2 w-full bg-base-200 p-4 sm:p-6 border-t border-t-primary bottom-0 flex items-center justify-between animate-slide-in-bottom animate-slide-distance-[100%] animate-duration-300"
        >
          <div
            class="cutout cutout-border cutout-sm has-[:disabled]:cutout-border-primary/70"
          >
            <button
              class="btn disabled:cursor-not-allowed disabled:border-0! disabled:bg-base-300!"
              :disabled="!activeEvent.prev"
              @click="selectEvent(activeEvent.prev)"
            >
              << Back
            </button>
          </div>
          <span class="font-body text-center text-[0.9375rem]">
            {{ activeEvent.item.description || "—" }}
          </span>
          <div
            class="cutout cutout-border cutout-sm has-[:disabled]:cutout-border-primary/70"
          >
            <button
              class="btn disabled:cursor-not-allowed disabled:border-0! disabled:bg-base-300!"
              :disabled="!activeEvent.next"
              @click="selectEvent(activeEvent.next)"
            >
              Next >>
            </button>
          </div>
        </div>
      </div>
    </div>
    <div
      ref="carouselEl"
      class="flex flex-1 border-l border-l-primary pl-6 sm:pl-8 max-md:py-12 py-8 min-w-3xs max-w-xs box-content max-lg:mx-auto max-md:overflow-clip max-md:[overflow-clip-margin:16px] justify-center"
      role="region"
      aria-roledescription="carousel"
      aria-label="Timeline events"
    >
      <div class="w-full flex flex-col gap-4 sm:gap-6 md:gap-8 max-md:h-72">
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
            class="md:group-data-active:translate-x-2 max-md:group-data-active:scale-102 max-md:not-group-data-active:opacity-75 cutout cutout-border cutout-md cutout-border-primary md:group-hover:translate-x-2 transition-all duration-300"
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
                      class="md:group-data-active:text-primary uppercase font-heading text-lg group-hover:scale-105 duration-300"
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
import { computed, ref, useTemplateRef } from "vue";
import { toLinked } from "@src/utils/list.ts";
import type { LinkedEvent, TimelineEvent } from "./types";
import { useTimelineCarousel } from "./use-timeline-carousel";
import { useTimelineMap } from "./use-timeline-map";

const props = defineProps<{
  events?: TimelineEvent[];
}>();

const mapEl = useTemplateRef<HTMLDivElement>("mapEl");
const carouselEl = useTemplateRef<HTMLDivElement>("carouselEl");

const events = computed(() => toLinked(props.events ?? []));
const activeEvent = ref<LinkedEvent | null>(null);

const { flyTo } = useTimelineMap({ mapEl, events, onSelect: selectEvent });

useTimelineCarousel({
  viewportEl: carouselEl,
  events,
  activeEvent,
  onSelect: selectEvent,
});

function selectEvent(event: LinkedEvent | null | undefined) {
  if (!event) return;

  activeEvent.value = event;
  flyTo(event);
}

function isActive(event: TimelineEvent) {
  return activeEvent.value?.item.id === event.id;
}
</script>
