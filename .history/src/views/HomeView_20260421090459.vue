<template>
  <main class="home-view">
    <BannerSlider />
    <h3>Order Now</h3>
    <ServiceGrid :services="services" />
    <section class="promos">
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

<style scoped>
.home-view{padding:16px;padding-bottom:80px}
.promos{margin-top:12px}
</style>
