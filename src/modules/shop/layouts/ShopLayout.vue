<template>
  <div class="min-h-screen bg-ink-950">
    <!-- Top Menu -->
    <TopMenu />

    <router-view />

    <!-- Footer -->
    <CustomFooter />
  </div>
</template>

<script setup lang="ts">
import TopMenu from '../components/TopMenu.vue'
import CustomFooter from '../components/CustomFooter.vue'
</script>
