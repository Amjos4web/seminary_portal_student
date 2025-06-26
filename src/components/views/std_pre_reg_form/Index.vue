<template>
	<div class="container-fluid">
  	<div class="row">
			<main class="col-md-10 col-lg-10 px-md-4 py-4">
	<div class="registration-container">
					<!-- Form Section -->
					<div class="form-section">
							<HeaderComp/>
							<div class="form-text text-center">
									<h4>Admission Portal</h4>
									<p>Welcome to NBTS Admission portal. Register to start an application and login if you already created an account.</p>
							</div>
							
							<div class="button-section text-center">
									<a href="" class="btn btn-theme">
										<router-link to="/login">
											Click here to Login to your account
										</router-link>
									</a>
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
											<label for="email" class="form-label">Email Address</label>
											 <div class="input-group">
												<span class="input-group-text">
													<font-awesome-icon :icon="['fas', 'envelope']" />
												</span>
											<input 
											type="email" 
											class="form-control" 
											v-model="form.email"
											placeholder="Enter your email address"
											>
										</div>
										<span class="text-danger small" v-if="v$.email.$error">
											{{ v$.email.$errors[0].$message }}
										</span>
									</div>
									
									<input type="submit" class="btn btn-theme w-100" value="Continue">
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
import { ref, defineComponent, reactive, computed } from 'vue'
import HeaderComp from "@/components/views/std_pre_reg_form/HeaderComp.vue"
import FormSideBar from "@/components/views/std_pre_reg_form/FormSideBar.vue"
import { useRouter } from 'vue-router';
import { useStore } from 'vuex';
import { useVuelidate } from "@vuelidate/core";
import { required, email } from "@vuelidate/validators";

defineComponent ({ name: "RegistrationStartPage" });
const router = useRouter()
const store = useStore()

// Getters
const isLoading = computed(() => store.getters["app/admission_form/isLoading"]);
const error = computed(() => store.getters["app/error"]);
const admissionFormID = computed(() => store.getters["app/admission_form/selectedFormId"])

const form = reactive({
	admission_id: admissionFormID.value,
	email: ''
})

// Validation rules
const rules = {
  email: { required, email },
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
		const response = await store.dispatch("app/admission_form/checkAccountAdmission", {
			admission_id: form.admission_id,
			email: form.email
		})
		
		if (response){
			if (response.data.exists === true){
				router.push(`/login`)
			} else {
				router.push(`/application/registration`)
			}
		}
	}
}
</script>

<style scoped>

</style>
