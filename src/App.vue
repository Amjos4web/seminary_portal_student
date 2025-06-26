<template>
  <router-view v-slot="{ Component }">
    <component :is="Component" />
  </router-view>
</template>

<script setup>
import { ref, watch  } from "vue";
import { useRoute, RouterView } from "vue-router";
import '@/assets/std_portal/css/bootstrap.min.css'
import '@/assets/std_pre_reg_form/css/index.css'

const route = useRoute();
const path = ref(window.location.pathname);

watch(route, (newRoute) => {
  path.value = newRoute.path;
});

</script>
<style>
/* Fade transition */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>
