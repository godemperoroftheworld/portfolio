import type { RollResult } from "@3d-dice/dice-box";
import { onBeforeUnmount, ref } from "vue";

const FADE_DURATION = 500;
const TOAST_DURATION = 2500;
const MAX_TOASTS = 5;

export interface DiceToast {
  id: string;
  text: string;
  crit: boolean;
  fail: boolean;
  hiding: boolean;
}

export function useDiceToast() {
  const toasts = ref<DiceToast[]>([]);
  const timers = new Set<ReturnType<typeof setTimeout>>();

  function later(callback: () => void, delay: number) {
    const timer = setTimeout(() => {
      timers.delete(timer);
      callback();
    }, delay);
    timers.add(timer);
  }

  function remove(id: string) {
    toasts.value = toasts.value.filter((toast) => toast.id !== id);
  }

  function hide(id: string) {
    const toast = toasts.value.find((item) => item.id === id);
    if (!toast || toast.hiding) return;

    toast.hiding = true;
    later(() => remove(id), FADE_DURATION);
  }

  function show(result: RollResult, modifier: number) {
    const roll = Number(result.value);
    const isCrit = roll === 20;
    const isFail = roll === 1;
    const total = (roll + modifier) * (isCrit ? 2 : 1);

    let sum = `${roll}`;
    if (modifier !== 0) {
      sum += modifier > 0 ? " + " : " - ";
      sum += `${Math.abs(modifier)}`;
    }

    while (toasts.value.length >= MAX_TOASTS) {
      remove(toasts.value[0].id);
    }

    const toast: DiceToast = {
      id: crypto.randomUUID(),
      text: isCrit ? `(${sum}) × 2 = ${total}` : `${sum} = ${total}`,
      crit: isCrit,
      fail: isFail,
      hiding: false,
    };
    toasts.value.push(toast);
    later(() => hide(toast.id), TOAST_DURATION);
  }

  onBeforeUnmount(() => {
    for (const timer of timers) {
      clearTimeout(timer);
    }
    timers.clear();
  });

  return { toasts, show };
}
