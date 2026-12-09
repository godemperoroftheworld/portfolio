<template>
  <div class="pointer-events-none absolute inset-0 z-2">
    <div
      id="dice-layer"
      class="absolute top-(--dice-top,0) left-0 content-height w-full overflow-hidden [&_canvas]:absolute [&_canvas]:left-0 [&_canvas]:top-0 [&_canvas]:h-[200%] [&_canvas]:w-[200%] [&_canvas]:origin-top-left [&_canvas]:scale-50 [&_canvas]:transition-opacity [&_canvas]:duration-500 [&_canvas]:ease-[cubic-bezier(0.4,0,0.2,1)] [&[data-fading]_canvas]:opacity-0 max-sm:fixed max-sm:top-0"
      :style="{ '--dice-top': `${top}px` }"
      :data-fading="fading ? '' : undefined"
    />

    <div
      class="fixed top-1/2 left-1/2 z-4 flex w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-2"
    >
      <div
        v-for="toast in toasts"
        :key="toast.id"
        class="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] [&>*]:self-start [&>*]:overflow-hidden starting:grid-rows-[0fr] animate-duration-500 data-hide:grid-rows-[0fr] data-hide:animate-fade-out"
        :data-hide="toast.hiding ? '' : undefined"
      >
        <div
          class="animate-fade-in-up rounded-box border px-6 py-3 font-mono text-xl shadow-lg animate-duration-500 data-hide:animate-slide-out-top data-hide:[--tw-anim-slide-distance:3rem]"
          :class="{
            'border-primary/70 bg-base-200 text-base-content':
              !toast.crit && !toast.fail,
            'border-success bg-success-dark text-success-content': toast.crit,
            'border-error bg-error-dark text-error-content': toast.fail,
          }"
          :data-hide="toast.hiding ? '' : undefined"
        >
          {{ toast.text }}
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { onBeforeUnmount, onMounted } from "vue";
import { useDiceBox } from "./use-dice-box";
import { useDiceToast } from "./use-dice-toast";

const { toasts, show } = useDiceToast();
const { top, fading, roll } = useDiceBox({ onResult: show });

function onDocumentClick(event: MouseEvent) {
  const target = event.target;
  if (!(target instanceof Element)) return;

  const button = target.closest<HTMLButtonElement>("[data-roller]");
  if (!button) return;

  void roll(Number(button.dataset.modifier ?? 0));
}

onMounted(() => document.addEventListener("click", onDocumentClick));
onBeforeUnmount(() => document.removeEventListener("click", onDocumentClick));
</script>
