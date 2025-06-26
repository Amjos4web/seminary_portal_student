<template>
  <div class="container">
  	<h1 class="h3 mb-4">Dashboard</h1>

		<WelcomeData :userData="userData"/>

    <div v-if="isLoading" class="text-center mb-5">
			<div class="spinner-border text-theme text-center" role="status">
			</div>
		</div>
		<div v-if="error && error.message" class="mb-5"> 
			<div class="text-center error-div">
			<span>
				{{ error.message }}
			</span>
			</div>
		</div>
    <div class="row row-cols-1 g-2">
      <div class="col" v-if="!completedRegistration" v-for="(item, index) in navItems" :key="index">
        <div class="card">
          <div class="card-body p-2">
            <router-link
              :to="item.to"
              class="nav-link d-flex align-items-center gap-2"
            >
              <font-awesome-icon :icon="['fas', 'book']" class="text-secondary" :style="{marginRight: '10px'}"/>
              <span>{{ item.label }}</span>
            </router-link>
          </div>
        </div>
      </div>
      <div class="col" v-else>
        <div class="alert alert-success text-center">
          <SuccessIcon />
          <h4 class="mt-5">You have successfully completed your registration</h4>
        </div>
      </div>
    </div>

	</div>
  
</template>

<script setup>
import WelcomeData from '@/components/views/std_portal/includes/WelcomeData.vue';
import { defineComponent, computed, onMounted } from 'vue'
import { useStore } from 'vuex';
import SuccessIcon from '@/components/icons/SuccessIcon.vue';
import Swal from 'sweetalert2';

defineComponent ({ name: "StudentDashboard" });
const store = useStore()
const user = computed(() => store.getters['app/auth/self']);
const userData = user.value
const admissionData = computed(() => store.getters["app/auth/admissionData"])
const hasPaidForForm = admissionData.value?.has_paid
const error = computed(() => store.getters['app/error'])
const isLoading = computed(() => store.getters["app/dashboard/isLoading"])
const completedRegistration = computed(() => admissionData.value === false);

console.log(store)

const navItems = [
  { to: { path: '/application/registration/complete', hash: '#bioData' }, label: 'Bio Data' },
  { to: { path: '/application/registration/complete', hash: '#experience' }, label: 'Experience' },
  { to: { path: '/application/registration/complete', hash: '#maritalStatus' }, label: 'Marital Status' },
  { to: { path: '/application/registration/complete', hash: '#educationQualification' }, label: 'Education' },
  { to: { path: '/application/registration/complete', hash: '#postSecondaryEducation' }, label: 'Post Secondary' },
  { to: { path: '/application/registration/complete', hash: '#program' }, label: 'Program' },
  { to: { path: '/application/registration/complete', hash: '#ministerialExperience' }, label: 'Ministerial Experience' },
  { to: { path: '/application/registration/complete', hash: '#baptistNonBaptist' }, label: 'Baptist & Non-Baptist' },
  { to: { path: '/application/registration/complete', hash: '#financialSupport' }, label: 'Financial Support' },
  { to: { path: '/application/registration/complete', hash: '#entranceExam' }, label: 'Entrance Exam' },
  { to: { path: '/application/registration/complete', hash: '#uploadDocument' }, label: 'Upload Documents' },
  { to: { path: '/application/registration/complete', hash: '#applicantPledge' }, label: 'Applicant Pledge' },
];

onMounted(async()=>{
  if (hasPaidForForm == false){
    Swal.fire({
      title: 'Payment not done yet',
      text: "Redirecting to form payment page...",
      icon: "error",
      timer: 3000,
      showConfirmButton: false,
    });

    setTimeout(() => {
      router.push("/student/payment/application-form/initiate");
    }, 3000);
  }
})

</script>
