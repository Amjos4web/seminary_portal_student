<template>
    <div class="student-dashboard d-flex flex-column vh-100">
      <TopNav :showDropdown="showDropdown" 
			:toggleSidebar="toggleSidebar"
			:user="userData"
      :stdAppNo="stdAppNo"
			/> <!-- Top Nav -->
      <!-- Main Layout with Sidebar and Content -->
      <div class="d-flex flex-grow-1 mt-header">
				<transition name="slide">
					<Sidebar :sidebarOpen="sidebarOpen"/> <!-- Sidebar -->
				</transition>
				<div
        v-if="sidebarOpen && isMobile"
        class="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50"
        @click="closeSidebar"
        style="z-index: 1025"
      ></div>
				<!-- Main Content -->
				<main  
				:class="['main-content p-4 mt-4 w-100', { 'ms-md-250': !isMobile }]"
				>
		
					<router-view /> <!-- Render student pages -->
				</main>
    	</div>
		</div>

</template>

<script setup>
import TopNav from '@/components/views/std_portal/includes/TopNav.vue';
import Sidebar from '@/components/views/std_portal/includes/Sidebar.vue';
import { useStore } from 'vuex'
import '@/assets/std_portal/css/bootstrap.min.css'
import '@/assets/std_portal/css/reg_style.css'
import '@/assets/css/custom-style.css'

import { defineComponent, ref, onMounted, onBeforeUnmount, computed } from 'vue'
defineComponent ({ name: "StudentPortalLayout" });

const store = useStore()
const sidebarOpen = ref(window.innerWidth >= 768) // open on desktop, closed on mobile
const showDropdown = ref(false)
const isMobile = ref(window.innerWidth < 768)
const admissionData = computed(() => store.getters["app/auth/admissionData"])
const userData = computed(() => store.getters['app/auth/self']);
const stdAppNo = admissionData.app_no
const stdImage = ref(null)

const fetchPassportImage = async(uploaded_image_id) => {
	store.commit("app/setError", null);

	try {
		const blob = await store.dispatch('app/dashboard/servePassportImage', {
			uploaded_image_id: uploaded_image_id,
		})
		if (stdImage.value) {
			URL.revokeObjectURL(stdImage.value);
		}
		stdImage.value = URL.createObjectURL(blob);
		
	} catch (err) {
		store.commit("app/setError", err);
		stdImage.value = null;
	}
}

// Optional: close dropdown on outside click or window resize
const handleResize = () => {
  isMobile.value = window.innerWidth < 768
  if (!isMobile.value) sidebarOpen.value = true
}

const toggleSidebar = () => {
  sidebarOpen.value = !sidebarOpen.value
}

const closeSidebar = () => {
  sidebarOpen.value = false
}


onMounted(() => {
  window.addEventListener('resize', handleResize)
})
onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize)
})

</script>
<style scoped>
/* Slide animation */
.slide-enter-active, .slide-leave-active {
  transition: transform 0.3s ease;
}
.slide-enter-from {
  transform: translateX(-100%);
}
.slide-leave-to {
  transform: translateX(-100%);
}
</style>