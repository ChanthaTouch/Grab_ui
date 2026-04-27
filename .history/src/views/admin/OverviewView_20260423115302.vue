<template>
  <div>
    <h1>Admin Overview</h1>
    <div class="kpi-grid">
      <div class="kpi">Total Users<br/><strong>12,345</strong></div>
      <div class="kpi">Total Orders<br/><strong>4,321</strong></div>
      <div class="kpi">Revenue<br/><strong>$123,456</strong></div>
    </div>
    <section>
      <h2>Live Map & Activity</h2>
      <p>Placeholder for live map and realtime metrics.</p>
    </section>
  </div>
</template>

<script setup>
</script>

<style scoped>
.kpi-grid { display:flex; gap:12px; margin:12px 0 }
.kpi { background:#fff; padding:12px; border-radius:8px; box-shadow:0 1px 2px rgba(0,0,0,0.05); flex:1 }
</style>
