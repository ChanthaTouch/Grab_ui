<template>
  <div class="px-4 py-3">
    <div
      class="flex items-center gap-3 bg-gray-100 rounded-2xl px-4 py-3 cursor-pointer"
      @click="$emit('click')"
    >
      <span class="text-gray-400 text-lg">🔍</span>
      <span class="text-gray-400 text-sm">{{ placeholder }}</span>
    </div>
  </div>
</template>

<script setup lang="ts">
withDefaults(defineProps<{
  placeholder?: string
}>(), {
  placeholder: 'ស្វែងរកអាហារ ឬសេវាកម្ម...',
})

defineEmits<{
  (e: 'click'): void
}>()
</script>
