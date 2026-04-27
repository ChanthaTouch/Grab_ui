<template>
  <header class="bg-[#1e3a2f] px-4 py-3 md:px-8 md:py-4 flex items-center gap-3 sticky top-0 z-50">
    <span class="text-white text-xl md:text-2xl font-bold tracking-tight shrink-0">{{ $t('appName') }}</span>

    <div class="flex-1 bg-white/15 rounded-full px-4 py-2 md:px-6 md:py-3 flex items-center gap-2 cursor-pointer"
      @click="$router.push('/search')">
      <span class="text-lg">🔍</span>
      <span class="text-white/70 text-sm">{{ $t('search.placeholder') }}</span>
    </div>

    <div class="flex items-center gap-2">
      <div class="flex items-center gap-2 mr-2">
        <button
          class="text-white/80 text-sm px-2 py-1"
          :class="{ 'font-bold': locale.value === 'en' }"
          @click="setLocale('en')"
        >
          EN
        </button>
        <button
          class="text-white/80 text-sm px-2 py-1"
          :class="{ 'font-bold': locale.value === 'km' }"
          @click="setLocale('km')"
        >
          ខ្មែរ
        </button>
      </div>

      <div class="w-8 h-8 bg-amber-400 rounded-full flex items-center justify-center text-white font-bold text-sm cursor-pointer"
           @click="$router.push('/wallet')">
        G
      </div>
      <div class="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center cursor-pointer"
           @click="$router.push('/profile')">
        👤
      </div>
    </div>
  </header>
</template>

<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { locale } = useI18n({ useScope: 'global' })
const setLocale = (l: string) => {
  locale.value = l
}
</script>
