<template>
  <div class="container">
  	<h1 class="h3 mb-4">Admission Status</h1>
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
    	  <div class="card admission-card shadow">
      <!-- Card Header -->
      <div class="card-header bg-info text-white">
        <h5 class="mb-0">Hello, {{ userData.last_name }} {{ userData.first_name }}</h5>
      </div>

      <!-- Card Body -->
      <div class="card-body text-center">
        <div v-if="admitted">
          <SuccessIcon/>
        </div>
        <div v-else>
          <FailureIcon/>
        </div>

        <p class="card-text mt-5">
          <strong>Application Status:</strong>&nbsp;
          <span :class="admitted ? 'text-success' : 'text-warning'">
            {{ admitted ? 'Admitted' : 'No Admission Yet' }}
          </span>
        </p>

        <p class="card-text">
          {{ admitted ? admittedMessage : notAdmittedMessage }}
        </p>

        <!-- Show buttons only if admitted -->
        <div v-if="admitted" class="d-flex justify-content-center mt-4 flex-wrap">
          <button class="btn btn-success mr-2">
            <font-awesome-icon :icon="['fas', 'credit-card']" />
            &nbsp;Pay Acceptance Fee
          </button>
          <button class="btn btn-primary">
            <font-awesome-icon :icon="['fas', 'file-download']" />
            &nbsp;Download Admission Letter
          </button>
        </div>
      </div>

      <!-- Card Footer -->
      <div class="card-footer text-muted text-center">
        For more details, please contact the admissions office.
      </div>
    </div>

	</div>
  
</template>

<script setup>
import { defineComponent, computed, ref } from 'vue'
import { useStore } from 'vuex';
import SuccessIcon from '@/components/icons/SuccessIcon.vue';
import FailureIcon from '@/components/icons/FailureIcon.vue';

defineComponent ({ name: "AdmissionStatus" });
const store = useStore()
const user = computed(() => store.getters['app/auth/self']);
const userData = user.value
const error = computed(() => store.getters['app/error'])
const isLoading = computed(() => store.getters["app/dashboard/isLoading"])
const admitted = ref(false)

const admittedMessage = ref('Congratulations! Your admission application has been successfully approved. We are excited to welcome you to Nigerian Baptist Theological Seminary Pastors School. Please check your email for further details on enrollment, orientation, and next steps.')
const notAdmittedMessage = ref('Sorry, you have not been offered admission yet. Please, check back later.')

</script>

<style scoped>
.admission-card {
  max-width: 600px;
  margin: auto;
}
</style>
