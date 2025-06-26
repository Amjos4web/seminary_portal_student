<template>
  <div class="container-fluid">
  	<div class="row">
			<main class="col-md-10 col-lg-10 px-md-4 py-4">
				<div class="registration-container">
					<!-- Form Section -->
					<div class="form-section">
							<HeaderComp/>
							<div class="form-text text-center">
									<h4>Admission Portal - Registration</h4>
									<p>Welcome to NBTS Admission portal. Register to start an application and login if you already created an account.</p>
							</div>
							<div class="form-text">
									<h4>Admission Registration</h4>
									<p>Please fill in the details below to register for admission.</p>
									<p>Contact support on this number Bimbo <b>09094689329</b> and Sola <b>08064240134</b></p>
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
							<div v-if="error && error.message"> 
								<div class="text-center error-div">
								<span>
									{{ error.message }}
								</span>
								</div>
							</div>
							<form @submit.prevent="onSubmit">
								<div class="mb-4">
											<label for="last name" class="form-label">Last Name</label><label class="required">*</label>
											<input 
											type="text" 
											class="form-control" 
											placeholder="Enter your surname"
											v-model="form.last_name"
											>
											<span class="text-danger small" v-if="errors.last_name || v$.last_name.$error">
												{{ errors.last_name || v$.last_name.$errors[0].$message }}
											</span>
									</div>
									<div class="mb-4">
											<label for="firstName" class="form-label">First Name</label><label class="required">*</label>
											<input 
											type="text" 
											class="form-control" 
											placeholder="Enter your first name"
											v-model="form.first_name"
											>
											<span class="text-danger small" v-if="errors.first_name || v$.first_name.$error">
												{{ errors.first_name || v$.first_name.$errors[0].$message }}
											</span>
									</div>
									
									<div class="mb-4">
											<label for="middleName" class="form-label">Middle Name</label><label class="required">*</label>
											<input 
											type="text" 
											class="form-control" 
											placeholder="Enter your other/middle name(s)"
											v-model="form.middle_name"
											>
											<span class="text-danger small" v-if="errors.middle_name || v$.middle_name.$error">
												{{ errors.middle_name || v$.middle_name.$errors[0].$message }}
											</span>
									</div>
                  <div class="mb-4">
											<label for="phone" class="form-label">Phone Number</label><label class="required">*</label>
											<input 
											type="tel" 
											class="form-control" 
											placeholder="Enter a valid Phone no"
											v-model="form.phone"
											>
											<span class="text-danger small" v-if="errors.phone|| v$.phone.$error">
												{{ errors.phone || v$.phone.$errors[0].$message }}
											</span>
									</div>

									<div class="mb-4">
											<label for="email" class="form-label">Email</label>
											<input 
											type="email" 
											class="form-control" 
											v-model="form.email"
                      disabled
											>
											<span class="text-danger small" v-if="errors.email || v$.email.$error">
												{{ errors.email || v$.email.$errors[0].$message }}
											</span>
									</div>
              

								 <div class="mb-4">
									<label for="new password" class="form-label">Password</label>
									
									<div class="input-group">
										<input 
											class="form-control" 
											placeholder="Password" 
											:type="showPassword ? 'text' : 'password'"
											v-model="form.password"
										/>
										<span 
											class="input-group-text"
											:style="{cursor: 'pointer', backgroundColor: '#f0f0f0'}"
											@click="togglePassword"
										>
											<font-awesome-icon :icon="showPassword ? ['fas', 'eye-slash'] : ['fas', 'eye']" />
										</span>
										
									</div>

									<span class="text-danger small" v-if="errors.password || v$.password.$error">
										{{ errors.password || v$.password.$errors[0].$message }}
									</span>
								</div>
									<input type="submit" class="btn btn-theme w-100" value="Register">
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
import Swal from 'sweetalert2'

defineComponent ({ name: "RegistrationPage" });
const router = useRouter()
const store = useStore()
const showPassword = ref(false)
const errors = ref([])

// Getters
const isLoading = computed(() => store.getters["app/admission_form/isLoading"]);
const error = computed(() => store.getters["app/error"]);
const admissionFormID = computed(() => store.getters["app/admission_form/selectedFormId"] ? store.getters["app/admission_form/selectedFormId"] : store.getters["app/auth/selectedFormId"])
const registrationEmail = computed(() => store.getters["app/admission_form/registrationEmail"])

const togglePassword = () => {
  showPassword.value = !showPassword.value;
};

const form = reactive({
	get admission_id() {
    return Number(admissionFormID.value)
  },
	email: registrationEmail.value,
	first_name: '',
	last_name: '',
	middle_name: '',
	password: '',
	phone: ''
})

// Validation rules
const rules = {
	admission_id: { required },
	first_name: { required },
	last_name: { required },
	middle_name: { required },
	password: { required },
	email: { required },
	phone: { required },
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
			const response = await store.dispatch("app/admission_form/savePreRegistration", {
				admission_id: form.admission_id,
				email: form.email,
				first_name: form.first_name,
				last_name: form.last_name,
				middle_name: form.middle_name,
				password: form.password,
				phone: form.phone
			})
			if (response){
				if (response.student.email_verified == false){
					Swal.fire({
							title: "Success",
							text: response.message,
							icon: "success",
							timer: 3000,
							showConfirmButton: false,
					});

					setTimeout(() => {
							router.push("/verify/email");
					}, 3000);
				} else {
					Swal.fire({
							title: "Success",
							text: response.message,
							icon: "success",
							timer: 3000,
							showConfirmButton: false,
					});

					setTimeout(() => {
							router.push("/login");
					}, 3000);
				}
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
</script>

<style scoped>

</style>
