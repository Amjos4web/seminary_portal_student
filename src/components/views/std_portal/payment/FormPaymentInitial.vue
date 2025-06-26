<template>
  <div class="container-fluid">
  	<div class="row">
		<main class="col-12 px-md-4 py-4 d-flex justify-content-center">
			<div class="w-100" style="max-width: 1000px;">
				<!-- Everything inside this div is now centered -->
				<HeaderComp />
				
				<div class="form-text text-center mb-4">
				<h4>Admission Portal - Payment Page</h4>
				</div>
				<div v-if="error && error.message" class="text-center error-div mb-3">
				<span>{{ error.message }}</span>
				</div>

				<div v-if="loaded && !alreadyPaid">
					<div class="table-responsive">
					<table class="table table-bordered table-hover align-middle">
					<thead class="table-dark">
					<tr>
						<th scope="col">Payment Type</th>
						<th scope="col">Session</th>
						<th scope="col">Amount (₦)</th>
						<th scope="col">Trans. Fee (₦)</th>
						<th scope="col">Total Amount (₦)</th>
						<th scope="col">Ref. No</th>
						<th scope="col">Status</th>
					</tr>
					</thead>
					<tbody v-if="isLoading">
						 <tr>
							<td colspan="8" class="text-center">
								<div class="spinner-border text-theme text-center" role="status">
									<span class="visually-hidden">Loading...</span>
								</div>
							</td>
						</tr>
					</tbody>
					
					<tbody v-else>
						<tr v-for="(pay, index) in formPaymentData" :key="pay.id">
							<td>{{ pay.payment_type }}</td>
							<td>{{ pay.session }}</td>
							<td>{{ formatCurrency(pay.amount) }}</td>
							<td>{{ formatCurrency(pay.transaction_fee) }}</td>
							<td><strong>{{ formatCurrency(pay.total_amount) }}</strong></td>
							<td>{{ pay.reference }}</td>
							<td>
								<span :class="['badge', getStatusClass(pay.status)]">
									{{ pay.status || 'Unknown' }}
								</span>
							</td>
						</tr>
						</tbody>
					</table>
				</div>

				<div class="text-center mt-4">
				<a
					:href="paymentCheckOutUrl"
					class="btn btn-success pay-btn"
					style="color: #fff;"
				>
					Proceed to Payment
				</a>
			
					
				</div>
				</div>
				<div v-if="loaded && alreadyPaid" class="text-center">
					<h2 class="text-success mb-3">{{ message }}</h2>
					<router-link to="/application/dashboard" class="btn btn-theme mt-4">Back to Home</router-link>
				</div>
			</div>
		</main>
    </div>
</div>
</template>

<script setup>
import { defineComponent, ref, computed, onMounted } from 'vue'
import HeaderComp from "@/components/views/std_pre_reg_form/HeaderComp.vue"
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
import { formatCurrency, getStatusClass } from '@/utility';

defineComponent ({ name: "FormPaymentInitialPage" });
const store = useStore()

// Getters
const isLoading = computed(() => store.getters["app/admission_form/isLoading"]);
const error = computed(() => store.getters["app/admission_form/error"]);
const admissionFormID = computed(() => store.getters["app/admission_form/selectedFormId"] ? store.getters["app/admission_form/selectedFormId"] : store.getters["app/auth/selectedFormId"])
const formPaymentData = ref([])
const paymentCheckOutUrl = ref(null)
const alreadyPaid = ref(false)
const message = ref('')
const loaded = ref(false) 


const getFormPaymentData = async () =>{
	store.commit("app/setError", null);

	try {
		const response = await store.dispatch("app/payment/formPaymentInitiate", admissionFormID.value)
		if (response && response.payment !== null && response.checkout !== null){
			formPaymentData.value = [response.payment]
			paymentCheckOutUrl.value = response.checkout.checkoutUrl
			alreadyPaid.value = false
		} else {
			message.value = response.message
			alreadyPaid.value = true
		}
	} catch (error) {
		// Commit the error to the store
		store.commit("app/setError", error.response?.data || "An error occurred.");
	} finally {
		loaded.value = true
	}
}

onMounted(()=>{
	getFormPaymentData()
})

</script>

<style scoped>
.table th,
.table td {
  vertical-align: middle;
}

.badge {
  font-size: 0.85rem;
  padding: 0.5em 0.75em;
}
.error-div {
  background-color: #fdd;
  padding: 1rem;
  border: 1px solid red;
  border-radius: 4px;
}

.table-responsive {
  overflow-x: auto;
}
</style>
