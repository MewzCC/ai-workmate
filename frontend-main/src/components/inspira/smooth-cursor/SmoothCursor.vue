<script lang="ts" setup>
import type { Component } from "vue";
import { Motion, useSpring } from "motion-v";
import { onBeforeUnmount, onMounted, ref } from "vue";
import DefaultCursor from "./DefaultCursor.vue";

interface Position {
  x: number;
  y: number;
}
interface SmoothCursorProps {
  target: HTMLElement;
  cursor?: Component;
  springConfig?: {
    damping: number;
    stiffness: number;
    mass: number;
    restDelta: number;
  };
}

const props = withDefaults(defineProps<SmoothCursorProps>(), {
  cursor: () => DefaultCursor,
  springConfig: () => ({
    damping: 45,
    stiffness: 400,
    mass: 1,
    restDelta: 0.001,
  }),
});

const isMoving = ref(false);
const lastMousePos = ref<Position>({ x: 0, y: 0 });
const velocity = ref<Position>({ x: 0, y: 0 });
const lastUpdateTime = ref(Date.now());
const previousAngle = ref(0);
const accumulatedRotation = ref(0);

const cursorX = useSpring(0, props.springConfig);
const cursorY = useSpring(0, props.springConfig);
const rotation = useSpring(0, {
  ...props.springConfig,
  damping: 60,
  stiffness: 300,
});
const scale = useSpring(1, {
  ...props.springConfig,
  stiffness: 500,
  damping: 35,
});
const visible = ref(false);
const tone = ref("yellow");
let idleTimer: ReturnType<typeof setTimeout> | undefined;

function hide() {
  visible.value = false;
  props.target.classList.remove("bm-smooth-cursor-active");
  if (rafId) cancelAnimationFrame(rafId);
  rafId = 0;
  pendingEvent = undefined;
  if (idleTimer) clearTimeout(idleTimer);
  for (const value of [cursorX, cursorY, rotation, scale]) value.stop();
}

function updateVelocity(currentPos: Position) {
  const currentTime = Date.now();
  const deltaTime = currentTime - lastUpdateTime.value;

  if (deltaTime > 0) {
    velocity.value = {
      x: (currentPos.x - lastMousePos.value.x) / deltaTime,
      y: (currentPos.y - lastMousePos.value.y) / deltaTime,
    };
  }

  lastUpdateTime.value = currentTime;
  lastMousePos.value = currentPos;
}

function smoothMouseMove(e: MouseEvent) {
  const target = e.target instanceof Element ? e.target : null;
  if (!target || !props.target.contains(target) || target.closest('input, textarea, select, [contenteditable="true"]')) {
    hide();
    return;
  }
  const currentPos = { x: e.clientX, y: e.clientY };
  if (!visible.value) {
    cursorX.jump(currentPos.x);
    cursorY.jump(currentPos.y);
    rotation.jump(0);
    scale.jump(1);
    lastMousePos.value = currentPos;
    lastUpdateTime.value = Date.now();
    previousAngle.value = 0;
    accumulatedRotation.value = 0;
    visible.value = true;
    props.target.classList.add("bm-smooth-cursor-active");
  }
  tone.value = target.closest('.bm-trust, .bm-gravity-lab, .bm-ticker, .bm-rail-panel-1, .bm-drag-1') ? "blue" : "yellow";
  updateVelocity(currentPos);

  const speed = Math.sqrt(velocity.value.x ** 2 + velocity.value.y ** 2);

  cursorX.set(currentPos.x);
  cursorY.set(currentPos.y);

  if (speed > 0.1) {
    const currentAngle = Math.atan2(velocity.value.y, velocity.value.x) * (180 / Math.PI) + 90;

    let angleDiff = currentAngle - previousAngle.value;
    if (angleDiff > 180) angleDiff -= 360;
    if (angleDiff < -180) angleDiff += 360;
    accumulatedRotation.value += angleDiff;
    rotation.set(accumulatedRotation.value);
    previousAngle.value = currentAngle;

    scale.set(0.95);
    isMoving.value = true;

    if (idleTimer) clearTimeout(idleTimer);
    idleTimer = setTimeout(() => {
      scale.set(1);
      isMoving.value = false;
    }, 150);
  }
}

let rafId = 0;
let pendingEvent: PointerEvent | undefined;

function throttledMouseMove(e: PointerEvent) {
  if (e.pointerType !== "mouse") { hide(); return; }
  pendingEvent = e;
  if (rafId) return;

  rafId = requestAnimationFrame(() => {
    rafId = 0;
    if (pendingEvent) smoothMouseMove(pendingEvent);
    pendingEvent = undefined;
  });
}

const visibility = () => { if (document.hidden) hide(); };
onMounted(() => {
  window.addEventListener("pointermove", throttledMouseMove, { passive: true });
  window.addEventListener("blur", hide);
  window.addEventListener("keydown", hide);
  props.target.addEventListener("pointerleave", hide);
  document.addEventListener("visibilitychange", visibility);
});
onBeforeUnmount(() => {
  hide();
  window.removeEventListener("pointermove", throttledMouseMove);
  window.removeEventListener("blur", hide);
  window.removeEventListener("keydown", hide);
  props.target.removeEventListener("pointerleave", hide);
  document.removeEventListener("visibilitychange", visibility);
});
</script>

<template>
  <Motion
    v-show="visible"
    as="div"
    class="bm-smooth-cursor"
    :data-tone="tone"
    :style="{
      position: 'fixed',
      left: cursorX,
      top: cursorY,
      translateX: '-50%',
      translateY: '-50%',
      rotate: rotation,
      scale,
      zIndex: 9998,
      pointerEvents: 'none',
      willChange: 'transform',
    }"
    :initial="{ scale: 0 }"
    :animate="{ scale: 1 }"
    :transition="{
      type: 'spring',
      stiffness: 400,
      damping: 30,
    }"
  >
    <component :is="props.cursor" />
  </Motion>
</template>
<style scoped></style>
