<template>
  <div
    class="service-item flex flex-col items-center gap-1 cursor-pointer p-2 rounded-2xl transition-all hover:bg-emerald-50 active:scale-95"
    @click="$emit('click')"
  >
    <div class="icon-box w-14 h-14 bg-emerald-50 rounded-2xl flex items-center justify-center text-2xl">
      {{ icon }}
    </div>
    <span class="text-[11px] font-medium text-gray-700 text-center leading-tight">{{ label }}</span>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  icon: string
  label: string
}>()

defineEmits<{
  (e: 'click'): void
}>()
</script>
