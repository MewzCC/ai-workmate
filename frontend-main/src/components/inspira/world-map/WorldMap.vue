<script setup lang="ts">
import DottedMap from "dotted-map";
import { computed } from "vue";
import { Motion } from "motion-v";

interface Dot {
  start: { lat: number; lng: number; label?: string };
  end: { lat: number; lng: number; label?: string };
}
interface Props {
  dots?: Array<Dot>;
  class?: string;
  lineColor?: string;
  mapColor: string;
  mapBgColor: string;
  animated?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  dots: () => [],
  lineColor: "#0EA5E9",
  animated: true,
});

const DottedMapCtor = (DottedMap as any).default ?? DottedMap;
const map = new DottedMapCtor({ height: 100, grid: "diagonal" });

const svgMap = computed(() =>
  map.getSVG({
    radius: 0.22,
    color: props.mapColor,
    shape: "circle",
    backgroundColor: props.mapBgColor,
  }),
);

function projectPoint(lat: number, lng: number) {
  const pin = map.getPin({ lat, lng });
  return { x: pin.x * (800 / map.image.width), y: pin.y * (400 / map.image.height) };
}

function createCurvedPath(dot: Dot) {
  const start = projectPoint(dot.start.lat, dot.start.lng);
  const end = projectPoint(dot.end.lat, dot.end.lng);
  const dx = end.x - start.x;
  const dy = end.y - start.y;
  const distance = Math.hypot(dx, dy);
  if (distance < 1) return `M ${start.x} ${start.y}`;
  // Short hops get a shallow arc; longer routes gain height without a minimum-height hump.
  const side = dx < 0 ? -1 : 1;
  const lift = Math.min(100, distance * (0.08 + 0.12 * Math.min(distance / 500, 1)));
  const controlX = (start.x + end.x) / 2 + side * dy / distance * lift * 2;
  const controlY = (start.y + end.y) / 2 - side * dx / distance * lift * 2;
  return `M ${start.x} ${start.y} Q ${controlX} ${controlY} ${end.x} ${end.y}`;
}

</script>

<template>
  <div class="relative aspect-[2/1] w-full rounded-lg bg-transparent font-sans">
    <img
      :src="`data:image/svg+xml;utf8,${encodeURIComponent(svgMap)}`"
      class="pointer-events-none size-full mask-[linear-gradient(to_bottom,transparent,white_10%,white_90%,transparent)] select-none"
      alt=""
      height="495"
      width="1056"
      :draggable="false"
    />
    <svg viewBox="0 0 800 400" class="pointer-events-none absolute inset-0 size-full select-none">
      <g v-for="(dot, i) in props.dots" :key="`path-group-${i}`">
        <Motion v-if="props.animated" :key="`start-upper-${i}`" as="path" class="nm-map-track" :d="createCurvedPath(dot)" fill="none" stroke="url(#path-gradient)" stroke-width="1"
          :initial="{ pathLength: 0 }" :animate="{ pathLength: 1 }" :transition="{ duration: 1, delay: 0.5 * i, ease: 'easeOut' }" />
        <path v-else class="nm-map-track" :d="createCurvedPath(dot)" fill="none" :stroke="props.lineColor" stroke-width="1" />
      </g>
      <defs>
        <linearGradient id="path-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="white" stop-opacity="0" />
          <stop offset="5%" :stop-color="props.lineColor" stop-opacity="1" />
          <stop offset="95%" :stop-color="props.lineColor" stop-opacity="1" />
          <stop offset="100%" stop-color="white" stop-opacity="0" />
        </linearGradient>
      </defs>
      <g v-for="(dot, i) in props.dots" :key="`points-group-${i}`">
        <g v-for="(point, j) in [dot.start, dot.end]" :key="`point-${j}`">
          <circle :cx="projectPoint(point.lat, point.lng).x" :cy="projectPoint(point.lat, point.lng).y" r="2" :fill="props.lineColor" />
          <circle :cx="projectPoint(point.lat, point.lng).x" :cy="projectPoint(point.lat, point.lng).y" r="2" :fill="props.lineColor" opacity="0.5">
            <animate v-if="props.animated" attributeName="r" from="2" to="8" dur="1.5s" begin="0s" repeatCount="indefinite" />
            <animate v-if="props.animated" attributeName="opacity" from="0.5" to="0" dur="1.5s" begin="0s" repeatCount="indefinite" />
          </circle>
        </g>
      </g>
    </svg>
  </div>
</template>
