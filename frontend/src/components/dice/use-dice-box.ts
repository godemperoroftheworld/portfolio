import type { default as DiceBoxInstance, RollResult } from "@3d-dice/dice-box";
import { onBeforeUnmount, onMounted, ref } from "vue";
import { resolveColorToHex } from "@src/utils/theme";

const LAYER_ID = "dice-layer";
const DICE_DURATION = 5000;
const FADE_DURATION = 500;
const SCROLL_THRESHOLD = 0.25;

interface UseDiceBoxOptions {
  onResult?: (result: RollResult, modifier: number) => void;
}

export function useDiceBox({ onResult }: UseDiceBoxOptions = {}) {
  const top = ref(0);
  const fading = ref(false);

  let box: DiceBoxInstance | null = null;
  let idleTimer: ReturnType<typeof setTimeout> | undefined; // Timer till we trigger clear
  let clearTimer: ReturnType<typeof setTimeout> | undefined; // Timer for clear to wait for fade
  let generation = 0;

  function scrolledAway() {
    return (
      Math.abs(window.scrollY - top.value) >=
      window.innerHeight * SCROLL_THRESHOLD
    );
  }

  function cancelTimers() {
    clearTimeout(idleTimer);
    clearTimeout(clearTimer);
  }

  function triggerFade() {
    if (box == null || fading.value) return;

    clearTimeout(idleTimer);
    fading.value = true;
    clearTimeout(clearTimer);
    clearTimer = setTimeout(() => {
      // Invalidate rolling dice
      generation++;
      try {
        box?.clear();
      } catch {
        // The box may not have finished initializing.
      }
      fading.value = false;
    }, FADE_DURATION);
  }

  function scheduleFade() {
    cancelTimers();
    idleTimer = setTimeout(triggerFade, DICE_DURATION);
  }

  function onScroll() {
    if (scrolledAway()) {
      triggerFade();
    }
  }

  async function getOrCreateBox() {
    if (box) return box;
    const { default: DiceBox } = await import("@3d-dice/dice-box");
    box = new DiceBox({
      container: `#${LAYER_ID}`,
      assetPath: "/assets/",
      theme: "sharp",
    });
    await box.init();
    return box;
  }

  async function roll(modifier: number) {
    cancelTimers();
    fading.value = false;
    top.value = window.scrollY;
    const rollGeneration = generation;

    const themeColor = resolveColorToHex(
      getComputedStyle(document.documentElement).getPropertyValue(
        "--color-primary",
      ),
    );

    try {
      const instance = await getOrCreateBox();
      const [result] = await instance.add(
        { qty: 1, sides: 20, modifier },
        { themeColor },
      );

      // If generation changed, it means we cleared the dice box
      if (rollGeneration !== generation) return;

      onResult?.(result, modifier);
    } catch (error) {
      console.error(error);
    } finally {
      scheduleFade();
    }
  }

  onMounted(() => {
    window.addEventListener("scroll", onScroll, { passive: true });
  });

  onBeforeUnmount(() => {
    window.removeEventListener("scroll", onScroll);
    cancelTimers();
    try {
      box?.clear();
    } catch {
      // The box may not have finished initializing.
    }
    box = null;
  });

  return { top, fading, roll };
}
