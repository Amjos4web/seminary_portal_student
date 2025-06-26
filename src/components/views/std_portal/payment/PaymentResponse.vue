<template>
	<div class="container-fluid">
  	<div class="row">
		<main class="col-12 px-md-4 py-4 d-flex justify-content-center">
			<div class="w-100" style="max-width: 900px;">
				<!-- Everything inside this div is now centered -->
				<HeaderComp />
				
				<div class="form-text text-center mb-4">
					<h4>Admission Portal - Payment Response Page</h4>
				</div>
				<div v-if="error && error.message" class="text-center error-div mb-3">
					<span>{{ error.message }}</span>
				</div>
				<div v-if="isLoading" class="text-center">
					<div class="spinner-border text-theme text-center" role="status">
						<span class="visually-hidden">Loading...</span>
					</div>
				</div>
				<div class="payment-response container d-flex flex-column justify-content-center align-items-center py-5" v-else>
					<div v-if="success == true" class="text-center">
						<!-- Success SVG Inline -->
						<SuccessIcon />
						<h2 class="text-success mb-3">{{ message }}</h2>
						<p>Thank you for your payment. Your transaction has been completed successfully.</p>
						<router-link to="/application/dashboard" class="btn btn-theme mt-4">Back to Home</router-link>
					</div>

					<div v-else-if="success == false" class="text-center">
						<!-- Failure SVG Inline -->
						<FailureIcon />
						<h2 class="text-danger mb-3">{{ message }}</h2>
						<p>Unfortunately, your payment could not be processed. Please try again or contact support.</p>
						<router-link to="/student/payment/application-form/initiate" class="btn btn-warning mt-4">Retry Payment</router-link>
					</div>

					<div v-else-if="success === null" class="text-center">
						<p>Loading payment status...</p>
					</div>
				</div>
			</div>
		</main>
	</div>
</div>
</template>

<script setup>
import { defineComponent, computed, onMounted, ref } from 'vue'
import SuccessIcon from '@/components/icons/SuccessIcon.vue';
import FailureIcon from '@/components/icons/FailureIcon.vue';
import HeaderComp from "@/components/views/std_pre_reg_form/HeaderComp.vue"
import { useStore } from 'vuex';

defineComponent ({ name: "PaymentResponsePage" });
const store = useStore()
const success = ref(null)
const message = ref('')
const hasVerified = ref(false)
const generatedAppNo = ref('')

// Getters
const isLoading = computed(() => store.getters["app/admission_form/isLoading"]);
const error = computed(() => store.getters["app/admission_form/error"]);
const reference = computed(() => store.getters["app/payment/paymentReference"])
const admissionFormID = computed(() => store.getters["app/admission_form/selectedFormId"] ? store.getters["app/admission_form/selectedFormId"] : store.getters["app/auth/selectedFormId"])

const verifyPayment = async () => {
  if (hasVerified.value) return;
  hasVerified.value = true;

  store.commit("app/setError", null);

  try {
    const response = await store.dispatch("app/payment/verifyPayment", reference.value);

    if (response && typeof response.success === "boolean") {
      success.value = response.success;
      message.value = response.message;
      
      if (response.success) {
        generateAppNo();
      }
    } else {
      success.value = false;
      message.value = "Unknown payment status.";
    }
  } catch (error) {
    store.commit("app/setError", error.response?.data || "An error occurred.");
    success.value = false;
    message.value = "An error occurred while verifying payment.";
  }
};


const generateAppNo = async () => {
  store.commit("app/setError", null)

  try {
    const response = await store.dispatch("app/payment/generateAppNo", admissionFormID.value)
		if (response && response.data){
			const appNo = response.data.app_no;
      generatedAppNo.value = appNo;

      const currentSelf = store.getters["app/auth/self"] || {};
      const updatedSelf = { ...currentSelf, app_no: appNo };
      store.commit("app/auth/setSelf", updatedSelf, { root: true });
		}
  } catch (error) {
    store.commit("app/setError", error.response?.data || "An error occurred.")
  }
}

onMounted(()=>{
	verifyPayment()
})
</script>

<style scoped>
.payment-response img {
	filter: drop-shadow(0 0 5px rgba(0, 0, 0, 0.1));
}
</style>

