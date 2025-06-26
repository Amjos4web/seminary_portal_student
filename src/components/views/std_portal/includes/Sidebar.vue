<template>
    <div>
		
       <!-- Sidebar -->
      <aside 
			class="sidebar bg-white border-end p-3 vh-100 position-fixed top-0 start-0 z-1030"
        :class="{
          'd-none': !sidebarOpen,
          'd-md-block': true
        }"
        style="width: 250px; margin-top: 8px;"
			>
        <nav>
          <ul class="nav flex-column">
            <li class="nav-item" >
							<router-link to="/application/dashboard" class="flex-1 whitespace-nowrap nav-link d-flex align-items-center gap-2" :class="{ 'active': isActiveSingle('/application/dashboard') }">
								<font-awesome-icon :icon="['fas', 'tachometer-alt']" class="text-grey" /> 
								<span>Dashboard</span>
							</router-link>
            </li>

            <li class="nav-item" >
							<router-link to="/application/profile" class="flex-1 whitespace-nowrap nav-link d-flex align-items-center gap-2" :class="{ 'active': isActiveSingle('/application/profile') }">
								<font-awesome-icon :icon="['fas', 'user']" class="text-grey" /> 
								<span>Profile</span>
							</router-link>
            </li>

						<li class="nav-item" v-if="!completedRegistration">
							<router-link to="/application/registration/complete" class="flex-1 whitespace-nowrap nav-link d-flex align-items-center gap-2" 
							:class="{ 'active': isActiveSingle('/application/registration/complete') }">
								<font-awesome-icon :icon="['fas', 'user']" class="text-grey" /> 
								<span>Complete Registration</span>
							</router-link>
            </li>
						
            <!-- <li class="nav-item">
							<router-link to="/" class="flex-1 whitespace-nowrap nav-link d-flex align-items-center gap-2" :class="{ 'active': isActiveSingle('/application/dashboard') }">
								<font-awesome-icon :icon="['fas', 'user']" class="text-grey" /> 
								<span>Profile</span>
							</router-link>
            </li> -->
            <li class="nav-item" v-if="!completedRegistration">
              <router-link :to="{ path: '/application/registration/complete', hash: '#bioData' }" class="flex-1 whitespace-nowrap nav-link d-flex align-items-center gap-2" >
								<font-awesome-icon :icon="['fas', 'book']" class="text-grey" /> 
								<span>Bio Data</span>
              </router-link>
            </li>
            <li class="nav-item" v-if="!completedRegistration">
              <router-link :to="{ path: '/application/registration/complete', hash: '#experience' }" class="flex-1 whitespace-nowrap nav-link d-flex align-items-center gap-2" >
								<font-awesome-icon :icon="['fas', 'book']" class="text-grey" /> 
								<span>Experience</span>
              </router-link>
            </li>
            <li class="nav-item" v-if="!completedRegistration">
              <router-link :to="{ path: '/application/registration/complete', hash: '#maritalStatus' }" class="flex-1 whitespace-nowrap nav-link d-flex align-items-center gap-2" >
								<font-awesome-icon :icon="['fas', 'book']" class="text-grey" /> 
								<span>Marital Status</span>
              </router-link>
            </li>
            <li class="nav-item" v-if="!completedRegistration">
              <router-link :to="{ path: '/application/registration/complete', hash: '#educationQualification' }" class="flex-1 whitespace-nowrap nav-link d-flex align-items-center gap-2" >
								<font-awesome-icon :icon="['fas', 'book']" class="text-grey" /> 
								<span>Education</span>
              </router-link>
            </li>
            <li class="nav-item" v-if="!completedRegistration">
              <router-link :to="{ path: '/application/registration/complete', hash: '#postSecondaryEducation' }" class="flex-1 whitespace-nowrap nav-link d-flex align-items-center gap-2" >
								<font-awesome-icon :icon="['fas', 'book']" class="text-grey" /> 
								<span>Post Secondary</span>
              </router-link>
            </li>
            <li class="nav-item" v-if="!completedRegistration">
              <router-link :to="{ path: '/application/registration/complete', hash: '#program' }" class="flex-1 whitespace-nowrap nav-link d-flex align-items-center gap-2" >
								<font-awesome-icon :icon="['fas', 'book']" class="text-grey" /> 
								<span>Program</span>
              </router-link>
            </li>
            <li class="nav-item" v-if="!completedRegistration">
              <router-link :to="{ path: '/application/registration/complete', hash: '#ministerialExperience' }" class="flex-1 whitespace-nowrap nav-link d-flex align-items-center gap-2" >
								<font-awesome-icon :icon="['fas', 'book']" class="text-grey" /> 
								<span>Ministerial Experience</span>
              </router-link>
            </li>
            <li class="nav-item" v-if="!completedRegistration">
              <router-link :to="{ path: '/application/registration/complete', hash: '#baptistNonBaptist' }" class="flex-1 whitespace-nowrap nav-link d-flex align-items-center gap-2" >
								<font-awesome-icon :icon="['fas', 'book']" class="text-grey" /> 
								<span>Baptist & Non-Baptist</span>
              </router-link>
            </li>
            
            <li class="nav-item" v-if="!completedRegistration">
              <router-link :to="{ path: '/application/registration/complete', hash: '#financialSupport' }" class="flex-1 whitespace-nowrap nav-link d-flex align-items-center gap-2" >
								<font-awesome-icon :icon="['fas', 'book']" class="text-grey" /> 
								<span>Financial Support</span>
              </router-link>
            </li>
            <li class="nav-item" v-if="!completedRegistration">
              <router-link :to="{ path: '/application/registration/complete', hash: '#entranceExam' }" class="flex-1 whitespace-nowrap nav-link d-flex align-items-center gap-2" >
								<font-awesome-icon :icon="['fas', 'book']" class="text-grey" /> 
								<span>Entrance Exam</span>
              </router-link>
            </li>
            <li class="nav-item" v-if="!completedRegistration">
              <router-link :to="{ path: '/application/registration/complete', hash: '#uploadDocument' }" class="flex-1 whitespace-nowrap nav-link d-flex align-items-center gap-2" >
								<font-awesome-icon :icon="['fas', 'book']" class="text-grey" /> 
								<span>Upload Documents</span>
              </router-link>
            </li>
            <li class="nav-item" v-if="!completedRegistration">
              <router-link :to="{ path: '/application/registration/complete', hash: '#applicantPledge' }" class="flex-1 whitespace-nowrap nav-link d-flex align-items-center gap-2" >
								<font-awesome-icon :icon="['fas', 'book']" class="text-grey" /> 
								<span>Applicant Pledge</span>
              </router-link>
            </li>
            <li class="nav-item" >
							<router-link to="/application/payment/history" class="flex-1 whitespace-nowrap nav-link d-flex align-items-center gap-2" :class="{ 'active': isActiveSingle('/application/payment/history') }">
								<font-awesome-icon :icon="['fas', 'bars']" class="text-grey" /> 
								<span>Payment History</span>
							</router-link>
            </li>
						<li class="nav-item">
              <router-link to="/application/admission" class="flex-1 whitespace-nowrap nav-link d-flex align-items-center gap-2" :class="{ 'active': isActiveSingle('/application/admission') }">
								<font-awesome-icon :icon="['fas', 'user-graduate']" class="text-grey" /> 
								<span>Admission Status</span>
							</router-link>
            </li>
            <li class="nav-item" @click="logoutUser">
              <a class="nav-link d-flex align-items-center gap-2" href="#" >
                <font-awesome-icon :icon="['fas', 'sign-out-alt']" class="text-grey" /> <span>Logout</span>
              </a>
            </li>
          </ul>
        </nav>
      </aside>
    </div>
</template>

<script setup>
import { defineComponent, defineProps, computed } from 'vue'
import { useStore } from "vuex"; 
import { useRouter, useRoute } from "vue-router";
import Swal from 'sweetalert2';

defineComponent ({ name: "Sidebar" });
defineProps({
	sidebarOpen: Boolean,
})

const router = useRouter();
const store = useStore();
const route = useRoute();
const isActiveSingle = (routePath) => route.path === routePath;
const admissionData = computed(() => store.getters["app/auth/admissionData"])
const completedRegistration = computed(() => admissionData.value === false);

const logoutUser = async () => {
  try {
    const res = await store.dispatch("app/auth/logout");

    if (res?.success) {
      // ✅ Show success alert
      await Swal.fire({
        icon: 'success',
        title: res.message || "Logout successful!",
        text: "Redirecting to login page...",
        timer: 2000,
        showConfirmButton: false,
      });

      // ✅ Navigate to login
      if (router.currentRoute.value.path !== '/login') {
        await router.push('/login');
      }

    }
  } catch (error) {
    console.error("Logout error:", error); // Log full error
    Swal.fire({
      icon: 'error',
      title: 'Logout Failed',
      text: error.message || "An unexpected error occurred."
    });
  }
};
</script>
<style scoped>
.sidebar .nav-link {
  display: flex;
  align-items: center;
  gap: 0.5rem; /* fallback if Bootstrap gap isn't working */
	font-size: 14px;
}

.sidebar .nav-link .fa-icon,
.sidebar .nav-link svg {
  min-width: 20px;
  text-align: center;
}

</style>