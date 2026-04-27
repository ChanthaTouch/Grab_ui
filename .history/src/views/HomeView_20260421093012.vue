<template>
  <main class="home-view px-4 pt-2 pb-20">
    <BannerSlider />
    <h3 class="text-lg font-semibold mt-6 mb-3 text-gray-900">Order Now</h3>
    <ServiceGrid :services="services" />
    <section class="promos mt-6">
      <PromoCard>Promo 1</PromoCard>
    </section>
  </main>
</template>

<script setup lang="ts">
import BannerSlider from '../components/BannerSlider.vue'
import ServiceGrid from '../components/ServiceGrid.vue'
import PromoCard from '../components/PromoCard.vue'

const services = [
  { label: 'Food' },
  { label: 'GoNow' },
  { label: 'Mart' },
  { label: 'Nham24' }
]
</script>