<template>
  <div class="container-fluid">
  	<div class="row">
			<main class="col-md-10 col-lg-10 px-md-4 py-4">
				<div class="registration-container">
					<!-- Form Section -->
					<div class="form-section">
							<HeaderComp/>
							<div class="form-text text-center">
									<h4>Admission Portal - Email Verification</h4>
									<p>Enter the OTP sent to your email address</p>
							</div>
							
							
							<div v-if="isLoading" class="text-center">
								<div class="spinner-border text-theme text-center" role="status">
									<span class="visually-hidden">Loading...</span>
								</div>
							</div>
							<div v-if="error  && error.message"> 
								<div class="text-center error-div">
								<span>
									{{ error.message }}
								</span>
								</div>
							</div>
							<form @submit.prevent="onSubmit">
									<div class="mb-4">
											<label for="email" class="form-label">Verification OTP</label>
											 <div class="input-group">
												<span class="input-group-text">
													<font-awesome-icon :icon="['fas', 'key']" />
												</span>
											<input 
											type="text" 
											class="form-control" 
											v-model="form.pin"
											placeholder="Enter your OTP"
											>
										</div>
										<span class="text-danger small" v-if="v$.pin.$error">
											{{ v$.pin.$errors[0].$message }}
										</span>
									</div>
									<div class="text-center">
										<input type="submit" class="btn btn-theme" value="Continue">&nbsp;
										<button type="button" @click="resendOTP()" class="btn btn-theme">Resend OTP</button>
									</div>
									
							</form>
							<div class="text-center mt-5">
								<a href="#" class="home-link">
								<router-link to="/">
									Home Page
								</router-link>
							</a>
							</div>
							
					</div>
					<!-- Sidebar Section -->
					<FormSideBar/>
			</div>
			</main>
    </div>
	</div>
</template>

<script setup>
import { defineComponent, reactive, computed, ref } from 'vue'
import HeaderComp from "@/components/views/std_pre_reg_form/HeaderComp.vue"
import FormSideBar from "@/components/views/std_pre_reg_form/FormSideBar.vue"
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
import { useVuelidate } from "@vuelidate/core";
import { required } from "@vuelidate/validators";
import Swal from 'sweetalert2';

defineComponent ({ name: "EmailVerificationPage" });
const router = useRouter()
const store = useStore()
const errors = ref([])

// Getters
const isLoading = computed(() => store.getters["app/admission_form/isLoading"]);
const error = computed(() => store.getters["app/error"]);

const form = reactive({
	pin: ''
})

// Validation rules
const rules = {
  pin: { required },
};

// Use Vuelidate
const v$ = useVuelidate(rules, form);

const onSubmit = async () =>{
	store.commit("app/setError", null);

	v$.value.$touch(); // Mark fields as touched

	if (v$.value.$invalid) {
		store.commit("app/setError", new Error("You have error in your data, make neccessary change(s) and submit again"));
		return;
	} else {
		try {
			const response = await store.dispatch("app/admission_form/verifyEmail", {
				pin: form.pin
			})
			
			if (response){
				Swal.fire({
					title: "Success",
					text: response.message,
					icon: "success",
					timer: 3000,
					showConfirmButton: false,
				});

				setTimeout(() => {
					router.push(`/student/payment/application-form/initiate`);
				}, 3000);
			}
		} catch (error) {
			// Commit the error to the store
			store.commit("app/setError", error.response?.data || "An error occurred.");

			// Display the stored error
			if (error.value) {
				Swal.fire({
						title: "Operation Failed",
						text: error.value.message || "An error occurred.",
						icon: "error",
				});
			}

			if (error.response && error.response.data.errors) {
				// Clear previous errors reactively
				for (const key in errors) {
					delete errors[key];
				}

				// Assign new errors from backend
				for (const field in error.response.data.errors) {
					if (Object.prototype.hasOwnProperty.call(error.response.data.errors, field)) {
						errors[field] = error.response.data.errors[field][0]; // use first message
					}
				}
			}
			
		}
	}
}

const resendOTP = async() => {
	store.commit("app/setError", null)

	try {
		const response = await store.dispatch("app/admission_form/generateEmailVerifyOTP")
		if (response){
			Swal.fire({
				title: "Success",
				text: response.message,
				icon: "success",
			});
		}
	} catch (error) {
		// Commit the error to the store
		store.commit("app/setError", error.response?.data || "An error occurred.");
	}
}
</script>

<style scoped>

</style>
