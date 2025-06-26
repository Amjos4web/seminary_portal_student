<template>
  <div class="container-fluid">
  	<div class="row">
			<main class="col-md-10 ml-sm-auto col-lg-10 px-md-4 py-4">
                <div class="registration-container">
				<div class="form-section">
                    
     <HeaderComp/>
			 
        <div class="form-text text-center">
            <h3>Password Reset Pin</h3>
            <p>Enter the email address you registered with</p>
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
        <form @submit.prevent="generateOTP()">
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

                <span class="text-danger small" v-if="v$.email.$error">
                    {{ v$.email.$errors[0].$message }}
                </span>
            </div>
						
            <input type="submit" class="btn btn-theme w-100" value="Proceed">
        </form>
        <div class="text-center mt-5">
								<a href="#" class="home-link">
								<router-link to="/login">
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
import { defineComponent, computed, reactive, toRaw } from 'vue'
import HeaderComp from "@/components/views/std_pre_reg_form/HeaderComp.vue"
import FormSideBar from "@/components/views/std_pre_reg_form/FormSideBar.vue"
import { useVuelidate } from "@vuelidate/core";
import { required, email } from "@vuelidate/validators";
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import Swal from 'sweetalert2'

defineComponent ({ name: "GeneratePasswordResetPin" });

// Vuex Store
const store = useStore();
const router = useRouter();

// Getters
const isLoading = computed(() => store.getters["app/auth/isLoading"]);
const error = computed(() => store.getters["app/error"]);

// Reactive form state
const form = reactive({
  email: "",
});

// Validation rules
const rules = {
  email: { required, email },
};

// Use Vuelidate
const v$ = useVuelidate(rules, form);

// Methods
const generateOTP = async () => {
  store.commit("app/setError", null);
  v$.value.$touch(); // Mark fields as touched

  if (v$.value.$invalid) {
    store.commit("app/setError", new Error("You have error in your data, make neccessary change(s) and submit again"));
    return;
  }

  try {
    const response = await store.dispatch("app/auth/generatePasswordResetOTP", toRaw(form));
    if (response) {
        Swal.fire({
            title: 'Success',
            text: response.message,
            icon: "success",
            timer: 3000,
            showConfirmButton: false,
        });

        setTimeout(() => {
            router.push("/reset/password");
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
  }
};
</script>

<style scoped>

</style>
