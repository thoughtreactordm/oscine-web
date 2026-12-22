<script setup lang="ts">
import type { TourShots } from "../../data/tour-shots";
import { SHOT_ALTS } from "../../data/learn-shots";
import TourShot from "../TourShot.vue";
import { sectionUi, sizes } from "./tour";

defineProps<{ shots: TourShots }>();
</script>

<template>
  <UPageSection
    id="noctalia"
    title="Noctalia sync"
    orientation="horizontal"
    class="section-rule"
    :ui="sectionUi"
  >
    <template #description>
      <p>
        If you run the Noctalia shell on Linux, Oscine can take its colors from your desktop. Pick
        Noctalia as the color source in the theme settings and Oscine sets itself up inside
        Noctalia, so every time you change your color scheme, Oscine changes right along with it.
      </p>
      <p class="mt-4">
        Surfaces, text, and the supporting colors follow your desktop. The accent stays with your
        theme, or with the album art if you've set it to follow.
      </p>
      <p class="mt-4">
        <ULink to="/learn/themes" class="text-sm font-medium text-primary hover:underline">
          Read the Noctalia setup guide →
        </ULink>
      </p>
    </template>

    <TourShot :shot="shots.themeNoctalia" :alt="SHOT_ALTS['theme-noctalia']" :sizes="sizes.half" />
  </UPageSection>
</template>
