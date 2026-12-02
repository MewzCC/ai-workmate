<script lang="ts" setup>
import type { LightSpeedOptions, LightSpeedProps } from "./LightSpeedApp";
import { defaultOptions, distortions, LightSpeedApp } from "./LightSpeedApp";
import { onBeforeUnmount, onMounted, useTemplateRef } from "vue";

const props = defineProps<LightSpeedProps>();
const emit = defineEmits<{ ready: []; unavailable: [] }>();
let lightSpeedApp: LightSpeedApp | undefined;

const containerRef = useTemplateRef("lightSpeedRef");

onMounted(() => {
  if (!containerRef.value) return;

  const mergedOptions: LightSpeedOptions = {
    ...defaultOptions,
    ...props.effectOptions,
  };

  if (typeof mergedOptions.distortion === "string") {
    mergedOptions.distortion = distortions[mergedOptions.distortion];
  }

  try {
    lightSpeedApp = new LightSpeedApp(containerRef.value, mergedOptions);
    lightSpeedApp.loadAssets().then(() => {
      if (!lightSpeedApp || lightSpeedApp.disposed) return;
      lightSpeedApp.init();
      emit("ready");
    }).catch(() => { lightSpeedApp?.dispose(); emit("unavailable"); });
  } catch {
    lightSpeedApp?.dispose();
    emit("unavailable");
  }
});
onBeforeUnmount(() => lightSpeedApp?.dispose());
</script>

<template>
  <div
    ref="lightSpeedRef"
    class="block h-full w-full overflow-hidden"
  />
</template>
