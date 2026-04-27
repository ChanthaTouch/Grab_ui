<template>
  <div
    class="bg-white rounded-2xl border border-gray-100 overflow-hidden cursor-pointer hover:-translate-y-0.5 transition-transform shadow-sm"
    @click="$emit('click')"
  >
    <!-- Image area -->
    <div
      class="h-24 flex items-center justify-center text-5xl"
      :style="{ background: bgColor }"
    >
      {{ emoji }}
    </div>

    <!-- Info -->
    <div class="p-3">
      <p class="text-sm font-semibold text-gray-900 leading-tight">{{ title }}</p>
      <p class="text-xs text-gray-500 mt-1">{{ sub }}</p>
      <p v-if="expiry" class="text-xs text-amber-600 font-medium mt-1">⏰ {{ expiry }}</p>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  emoji: string
  title: string
  sub?: string
  expiry?: string
  bgColor?: string
}>()

defineEmits<{
  (e: 'click'): void
}>()
</script>
