<template>
  <div class="container-fluid">
  	<div class="row">
			<main class="col-md-10 col-lg-10 px-md-4 py-4">
          <div class="registration-container">
				<div class="form-section">
                    
     <HeaderComp/>
        <div class="form-text text-center">
            <h3>Admission Portal Login</h3>
            <p>Welcome to NBTS Admission portal. Register to start an application and login if you already created an account.</p>
        </div>
        <div class="button-section text-center">
            <a href="#" class="btn btn-theme">
                <router-link to="/">
                    Click here to create an account
                </router-link>
            </a>
        </div>
        <div v-if="emailExistMessage"> 
          <div class="alert alert-success">
            <span>
              {{ emailExistMessage }}
            </span>
          </div>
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
        <form @submit.prevent="authenticate">
            <div class="mb-4">
                <label for="email address" class="form-label">Email Address</label>

                <div class="input-group">
                    <span class="input-group-text">
                        <font-awesome-icon :icon="['fas', 'envelope']" />
                    </span>
                    <input 
                    class="form-control" 
                    placeholder="Email Address" 
                    type="text" 
                    v-model="form.email"
                    autofocus 
                    />
                </div>

                <span class="text-danger small" v-if="errors.email || v$.email.$error">
                    {{ errors.email || v$.email.$errors[0].$message }}
                </span>
            </div>


            <div class="mb-4">
                <label for="password" class="form-label">Password</label>
                 <div class="input-group">
                    <span class="input-group-text">
                        <font-awesome-icon :icon="['fas', 'key']" />
                    </span>
                <input 
                :type="showPassword ? 'text' : 'password'"
                class="form-control" 
                placeholder="Password"
                v-model="form.password"
                >
               </div>
               <span class="text-danger small" v-if="errors.password || v$.password.$error">
                    {{ errors.password || v$.password.$errors[0].$message }}
                </span>
            </div>
            <div class="checkbox" style="text-align:left; margin-bottom: 30px;">
                <label class="show-pass" style="cursor: pointer">
                    <input type="checkbox"
                     @click="togglePassword"> 
                     Show Password 
                </label>
                <label style="float: right;">
                    <a href="#" style="color: #333; font-size: 14px; font-weight: none;margin-top: 10px;" class="home-link">
                        <router-link to="/password/reset/generate/pin">
                            Reset Password
                        </router-link>
                        
                    </a>
                </label>
            </div>

            <input type="submit" class="btn btn-theme w-100" value="Login">
        </form>
        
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
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { useVuelidate } from "@vuelidate/core";
import { required, email } from "@vuelidate/validators";
import Swal from 'sweetalert2';

defineComponent ({ name: "LoginPage" });

// Vuex Store
const store = useStore();
const router = useRouter();
const showPassword = ref(false)
const errors = reactive({})
const isLoading = computed(() => store.getters["app/auth/isLoading"]);
const error = computed(() => store.getters["app/error"]);
const emailExistMessage = computed(() => store.getters["app/admission_form/emailExistMessage"])

const togglePassword = () => {
  showPassword.value = !showPassword.value;
};

// Reactive form state
const form = reactive({
  email: "",
  password: ""
});

// Validation rules
const rules = {
  email: { required, email },
  password: { required }
};

// Use Vuelidate
const v$ = useVuelidate(rules, form);

const authenticate = async () => {

  store.commit("app/setError", null);
  v$.value.$touch(); // Mark fields as touched

  if (v$.value.$invalid) {
    store.commit("app/setError", new Error("Invalid Login Detail"));
    return;
  }

  try {
    const response = await store.dispatch("app/auth/login", {
      email: form.email,
      password: form.password
    });
    if (response) {
      if (response.user.change_psd === 0) {
        router.push("/change/password");
      } else if (response.user.email_verified == false) {
        router.push("/verify/email")
      } else if (response.admission.has_paid == false) {
        router.push("/student/payment/application-form/initiate")
      } else {
        Swal.fire({
          title: response.message,
          text: "Redirecting to dashboard...",
          icon: "success",
          timer: 3000,
          showConfirmButton: false,
        });

        setTimeout(() => {
          router.push("/application/dashboard");
        }, 3000);
      }
    } else {
      Swal.fire({
        title: "Login Failed",
        text: "An unknown error occurred.",
        icon: "error",
      });
    }
  } catch (error) {
    // Commit the error to the store
    store.commit("app/setError", error.response?.data ? error.response.data : error );

    // Display the stored error
    if (error.response?.data ? error.response?.data : error) {
      Swal.fire({
        title: "Login Failed",
        text: error.response?.data ? error.response?.data.message : error,
        icon: "error",
      });
    }
  }
};
</script>
