<script setup lang="ts">
import { centeredUi } from "./tour";
</script>

<template>
  <UPageSection id="lyrics" title="Lyrics" class="section-rule" :ui="centeredUi">
    <template #description>
      <p>
        The Stage shows lyrics too, and synced lyrics scroll along with the song. Oscine reads them
        from a .lrc file next to the track or from the file's own tags, and with online lookups on
        it can find them on LRCLIB.
      </p>
      <p class="mt-4">
        <ULink to="/learn/stage" class="text-sm font-medium text-primary hover:underline">
          Read about lyrics on the Stage →
        </ULink>
      </p>
    </template>
  </UPageSection>
</template>
