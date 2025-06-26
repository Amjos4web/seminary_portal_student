<template>
  <div class="container">
  	<h1 class="h3 mb-4">Payment History</h1>
    <WelcomeData :userData="userData"/>
		<div v-if="error && error.message" class="mb-5"> 
			<div class="text-center error-div">
			<span>
				{{ error.message }}
			</span>
			</div>
		</div>
     <div class="row mb-5">
      <div class="col d-flex justify-content-end">
        <button type="button" @click="reloadData" class="btn btn-info btn-sm">
          <font-awesome-icon :icon="['fas', 'refresh']" class="custom-icon-1 text-blue-500 w-6 h-6" />&nbsp;
          Refresh Data
        </button>
      </div>
    </div>

					<div class="table-responsive">
					<table class="table table-bordered table-hover align-middle">
					<thead class="table-dark">
					<tr>
						<th scope="col">Payment Type</th>
						<th scope="col">Session</th>
						<th scope="col">Amount (₦)</th>
						<th scope="col">Trans. Fee (₦)</th>
						<th scope="col">Currency</th>
						<th scope="col">Ref. No</th>
						<th scope="col">Status</th>
            <th scope="col">Verify</th>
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
						<tr v-for="(pay) in paymentData" :key="pay.id">
							<td>{{ pay.payment_type }}</td>
							<td>{{ pay.session }}</td>
							<td>{{ formatCurrency(pay.amount) }}</td>
							<td>{{ formatCurrency(pay.transaction_fee) }}</td>
							<td>{{ pay.currency }}</td>
							<td>{{ pay.reference }}</td>
							<td>
								<span :class="['badge', getStatusClass(pay.status)]">
									{{ pay.status || 'Unknown' }}
								</span>
							</td>
              <td>
                <button class="btn btn-success btn-sm" @click="verifyPayment(pay.reference)">Verify</button>
              </td>
						</tr>
						</tbody>
					</table>
				</div>
				</div>
  
</template>

<script setup>
import WelcomeData from '@/components/views/std_portal/includes/WelcomeData.vue';
import { defineComponent, onMounted, computed, ref } from 'vue'
import { useStore } from 'vuex';
import Swal from 'sweetalert2';
import { formatCurrency, getStatusClass } from '@/utility';

defineComponent ({ name: "PaymentHistory" });
const store = useStore()
const paymentData = ref([])
const paymentReference = ref(null)
const user = computed(() => store.getters['app/auth/self']);
const userData = user.value
const error = computed(() => store.getters['app/error'])
const isLoading = computed(() => store.getters["app/dashboard/isLoading"])

const fetchPayment = async () => {
	try {
		const response = await store.dispatch("app/payment/fetchPayment")
		if (response && response.data){
			paymentData.value = response.data
		} else {
			paymentData.value = []
		}
	} catch (error) {
    store.commit("app/setError", error);
		paymentData.value = [];
	}
}

const verifyPayment = async(reference) => {
	store.commit("app/setError", null)

	try {
		const response = await store.dispatch("app/payment/verifySinglePayment", reference)
		if (response && response.data){
			Swal.fire({
				title: "Success",
				text: response.message,
				icon: "success"
			});
		}
	} catch (error) {
		// Commit the error to the store
		store.commit("app/setError", error.response?.data || "An error occurred.");
	}
}

const reloadData = () => {
	fetchPayment()
}

onMounted(async()=>{
	fetchPayment()
})
</script>
