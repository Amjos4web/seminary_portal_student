<template>
  <div class="container-fluid">
  	<div class="row">
			<main class="col-md-10 col-lg-10 px-md-4 py-4">
          <div class="registration-container">
				<div class="form-section">
                    
     <HeaderComp/>
        <div class="form-text text-center">
            <h3>Password Reset</h3>
            <p>Enter the pin sent to your email</p>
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
        <form @submit.prevent="resetPassword()">
            <div class="mb-4">
						<label for="pin" class="form-label">Pin</label>

						<div class="input-group">
							<input 
								id="pin"
								class="form-control" 
								placeholder="Enter Pin" 
								type="text" 
								v-model="form.pin"
								autofocus 
							/>
						</div>

						<span class="text-danger small" v-if="errors.pin || v$.pin.$error">
							{{ errors.pin || v$.pin.$errors[0].$message }}
						</span>
					</div>

           <div class="mb-4">
						<label for="new password" class="form-label">New Password</label>
						
						<div class="input-group">
							<input 
								class="form-control" 
								placeholder="New Password" 
								:type="showPassword ? 'text' : 'password'"
								v-model="form.newPsd"
							/>
							<span 
								class="input-group-text"
								style="cursor: pointer; background-color: #f0f0f0;"
								@click="togglePassword"
							>
								<font-awesome-icon :icon="showPassword ? ['fas', 'eye-slash'] : ['fas', 'eye']" />
							</span>
						</div>

						<span class="text-danger small" v-if="v$.newPsd.$error">
							{{ v$.newPsd.$errors[0].$message || "Password does not match" }}
						</span>
					</div>
						 <div class="mb-4">
							<label for="confirmPassword" class="form-label">Confirm New Password</label>
							
							<div class="input-group">
								<input 
									id="confirmPassword"
									class="form-control" 
									placeholder="New Password" 
									:type="showPassword2 ? 'text' : 'password'"
									v-model="form.confirmPassword"
								/>
								<span 
									class="input-group-text"
									style="cursor: pointer; background-color: #f0f0f0;"
									@click="togglePassword2"
								>
									<font-awesome-icon :icon="showPassword2 ? ['fas', 'eye-slash'] : ['fas', 'eye']" />
								</span>
							</div>

							<span class="text-danger small" v-if="v$.confirmPassword.$error">
								{{ v$.confirmPassword.$errors[0].$message || "Password does not match" }}
							</span>
						</div>
            <input type="submit" class="btn btn-theme w-100" value="Reset Password">
        </form>
        <div class="text-center mt-5">
								<a href="#" class="home-link">
								<router-link to="/password/reset/generate/pin">
									Go back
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
import HeaderComp from "@/components/views/std_pre_reg_form/HeaderComp.vue"
import FormSideBar from "@/components/views/std_pre_reg_form/FormSideBar.vue"
import { reactive, computed, toRaw, ref, defineComponent } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { useVuelidate } from "@vuelidate/core";
import { required, email,sameAs } from "@vuelidate/validators";
import Swal from 'sweetalert2'

defineComponent ({ name: "PasswordReset" });

// Vuex Store
const store = useStore();
const router = useRouter();
const showPassword = ref(false)
const showPassword2 = ref(false)
const errors = ref([])
// Getters
const passwordResetEmail = computed(() => store.getters['app/auth/resetPasswordEmail'])
const isLoading = computed(() => store.getters["app/auth/isLoading"]);
const error = computed(() => store.getters["app/error"]);

// Reactive form state
const form = reactive({
  email: passwordResetEmail.value,
  newPsd: "",
  pin: "",
  confirmPassword: ""
});

// Validation rules
const rules = {
  email: { required, email },
  newPsd: { required },
  pin: { required },
  confirmPassword: { required, 
		sameAsNewPassword: sameAs(computed(() => form.newPsd)),
	}
};

const togglePassword = () => {
  showPassword.value = !showPassword.value;
};

const togglePassword2 = () => {
  showPassword2.value = !showPassword2.value;
};

// Use Vuelidate
const v$ = useVuelidate(rules, form);

// Methods
const resetPassword = async () => {
  store.commit("app/setError", null);

  v$.value.$touch(); // Mark fields as touched

  if (v$.value.$invalid) {
    store.commit("app/setError", new Error("You have error in your data, make neccessary change(s) and submit again."));
    return;
  }

  if (form.newPsd != form.confirmPassword){
		const error = new Error("Password does not match")
		store.commit("app/setError", error);
		return
	} else {
        try {
            const response = await store.dispatch("app/auth/resetPassword", toRaw(form));
						console.log(response)
            if (response) {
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
            
            } else {
            Swal.fire({
                title: "Failed",
                text: "An unknown error occurred.",
                icon: "error",
            });
            }
        } catch (error) {
            // Commit the error to the store
            store.commit("app/setError", error.response?.data || "An error occurred.");

            // Display the stored error
            if (error.value) {
            Swal.fire({
                title: "Login Failed",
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
};



</script>

<style scoped>

</style>
