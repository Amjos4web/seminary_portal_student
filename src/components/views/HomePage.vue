<template>
  <div class="container py-5">
    
    <!-- Login link row -->
    <div class="d-flex justify-content-end mb-3">
      <router-link to="/login" class="btn btn-outline-success">
        Login to Portal
      </router-link>
    </div>

    <!-- Logo and Headings -->
    <div class="text-center mb-10">
      <img src="/images/logo.png" alt="NBTS" class="img-fluid mb-3" :style="{ width: '10%' }" /><br />
      <h4 class="fw-bold custom-heading-1">
        Welcome to Nigeria Baptist Theological Seminary Pastor's Portal
      </h4>
      <h4 class="fw-bold mb-5">Available Admission Forms</h4>
    </div>

    <!-- Error message -->
    <div v-if="error && error.message">
      <div class="text-center error-div">
        <span>{{ error.message }}</span>
      </div>
    </div>

    <!-- Admission Forms -->
    <div class="row g-4">
      <div v-if="isLoading" class="text-center">
        <div class="spinner-border text-theme text-center" role="status">
          <span class="visually-hidden">Loading...</span>
        </div>
      </div>

      <div v-else>
        <div
          :class="[
            forms.length === 1 ? 'col-md-6 m-auto' :
            forms.length <= 3 ? 'col-md-6 col-lg-4' :
            'col-md-6 col-lg-6'
          ]"
          v-for="form in forms"
          :key="form.admission_id"
        >
          <div class="card h-100 shadow-sm border-0">
            <div class="card-body d-flex flex-column">
              <div class="d-flex justify-content-between align-items-center">
                <h5 class="card-title mb-0">{{ form.session }} {{ form.prog_name }} Admission Form</h5>
              </div>
              <p class="mt-auto">
                <strong>Form Closes On:</strong>
                <span class="text-warning ml-10">{{ formatDate(form.end_date) }}</span>
              </p>
              <button
                class="btn btn-theme mt-3"
                :disabled="form.visible == 0"
                @click="apply(form)"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- No forms available -->
    <div v-if="!isLoading && forms.length === 0" class="text-center mt-5 text-muted">
      No admissions available at this time.
    </div>
  </div>
</template>


<script setup>
import { ref, defineComponent, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from 'vuex';
import { formatDate } from '@/utility';
defineComponent ({ name: "HomePage" });

const router = useRouter()
const store = useStore()
const forms = ref([])

const isLoading = computed(() => store.getters["app/admission_form/isLoading"]);
const error = computed(() => store.getters["app/error"]);

const getAdmissionForms = async() => {
  try {
    const response = await store.dispatch("app/admission_form/getAdmissionForm")
    if (response && response.data){
      forms.value = response.data
    }
  } catch (error) {
    // Commit the error to the store
			store.commit("app/setError", error.response?.data || "An error occurred.")
  }
  
}

const apply = (form) => {
  store.commit('app/admission_form/setSelectedFormId', form.admission_id);
  router.push(`/registration/start`)
}

onMounted(()=>{
  getAdmissionForms()
})
</script>

<style scoped>

.card-title {
  font-weight: 600;
}
.custom-heading-1 {
  background: #41b841;
  color: #ffffff;
  padding: 10px;
  width: 100%;
}
.ml-10 {
  margin-left: 10px;
}
</style>
