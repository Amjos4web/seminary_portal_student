<template>
  <div class="container">
  	<h1 class="h3 mb-4">Profile</h1>
    <WelcomeData :userData="userData"/>
    <div v-if="isLoading" class="text-center mb-5">
			<div class="spinner-border text-theme text-center" role="status">
			</div>
		</div>
		<div v-if="error && error.message" class="mb-5"> 
			<div class="text-center error-div">
			<span>
				{{ error.message }}
			</span>
			</div>
		</div>

		<!-- Registration Progress -->
		<div class="mb-4">
			<label for="progressStatus" class="form-label">Registration Progress</label>
			<div class="progress">
				<div class="progress-bar progress-bar-striped bg-info" role="progressbar"
					:style="{width: completedRegistration ? '100%' : '0%'}" aria-valuenow="50" aria-valuemin="0" aria-valuemax="100">
          {{ completedRegistration ? '100%' : '50%'}}
        </div>
			</div>
		</div>

		<!-- Profile Image -->
		<div class="text-center mb-5">
			<img :src="userData.passport ? userData.passport : '/images/avatar.png'" :alt="userData.last_name" class="img-fluid rounded-circle shadow" width="120">
		</div>


    <div class="row">
      <div class="col d-flex justify-content-end">
        <button type="button" @click="reloadStudentData" class="btn btn-success btn-sm">
          <font-awesome-icon :icon="['fas', 'refresh']" class="custom-icon-1 text-blue-500 w-6 h-6" />&nbsp;
          Refresh Data
        </button>
      </div>
    </div>


		<div class="mb-5">
			<h5 class="text-theme">Personal Information</h5>
			<hr>
			<div class="table-responsive">
        <table class="table table-bordered">
          <tbody>
            <tr>
              <th><b>Surname</b></th>
              <td>{{ userData.last_name }}</td>
              <th><b>First Name</b></th>
              <td>{{ userData.first_name }}</td>
              <th><b>Middle Name</b></th>
              <td>{{ userData.middle_name }}</td>
            </tr>
            <tr>
              <th><b>Date of Birth</b></th>
              <td v-if="studentData?.bio_data">
                {{ studentData.bio_data.date_of_birth }}
              </td>
              <th><b>Email Address</b></th>
              <td v-if="studentData?.bio_data">
                {{ userData.email }}
              </td>
              <th><b>Phone No</b></th>
              <td v-if="studentData?.bio_data">
                {{ userData.phone }}
              </td>
            </tr>
            <tr>
              <th><b>Hometown</b></th>
              <td v-if="studentData?.bio_data">
                {{ studentData.bio_data.home_town }}
              </td>
              <th><b>State of Origin</b></th>
              <td v-if="studentData?.bio_data">
                {{ studentData.bio_data.state_of_origin }}
              </td>
              <th><b>Country</b></th>
              <td v-if="studentData?.bio_data">
                {{ studentData.bio_data.country }}
              </td>
            </tr>
            <tr>
              <th><b>Language(s) Spoken</b></th>
              <td colspan="2" v-if="studentData?.bio_data">
                <span v-for="(lang, index) in studentData.bio_data.languages" :key="index" class="me-2">
                  {{ lang }}<span v-if="index < studentData.bio_data.languages.length - 1">, </span>
                </span>
              </td>
              <th><b>Gender</b></th>
              <td colspan="2" v-if="studentData?.bio_data">
                {{ studentData.bio_data.gender }}
              </td>
            </tr>
            <tr>
              <th><b>Postal Address</b></th>
              <td colspan="2" v-if="studentData?.bio_data">
                {{ studentData.bio_data.postal_address }}
              </td>
              <th><b>Permanent Home Address</b></th>
              <td colspan="2" v-if="studentData?.bio_data">
                {{ studentData.bio_data.home_address }}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

		</div>

		<!-- Repeat This Pattern for Other Sections -->
  <div class="mb-5">
    <h5 class="text-theme">Christian Experience</h5>
    <hr>
    <table class="table table-bordered">
      <tbody >
        <tr>
          <th>When did you accept Jesus Christ as your Lord and Saviour?</th>
          <td colspan="5" v-if="studentData?.christian_experience">
            {{ studentData.christian_experience.accept_jesus_date }}
          </td>
        </tr>
        <tr>
          <th>Where</th>
          <td colspan="2" v-if="studentData?.christian_experience">
            {{ studentData.christian_experience.where_accept_jesus }}
          </td>
          <th>By Whom</th>
          <td colspan="2" v-if="studentData?.christian_experience">
            {{ studentData.christian_experience.who_lead_you_to_christ }}
          </td>
        </tr>
        <tr>
          <th>Name and address of your present Church</th>
          <td colspan="5" v-if="studentData?.christian_experience">
            {{ studentData.christian_experience.name_and_address_of_present_church }}
          </td>
        </tr>
      </tbody>
      
    </table>
  </div>

  <!-- Marital Status -->
  <div class="mb-5">
    <h5 class="text-theme">Marital Status</h5>
    <hr>
    <table class="table table-bordered">
      <tbody>
        <tr>
        <th>Marital Status</th>
        <td v-if="studentData?.marital_status">
          {{ studentData.marital_status.status }}
        </td>
        <th>Name of Spouse</th>
        <td v-if="studentData?.marital_status">
          {{ studentData.marital_status.spouse_name }}
        </td>
        <th>Date of Birth of Spouse</th>
        <td v-if="studentData?.marital_status">
          {{ studentData.marital_status.spouse_date_of_birth }}
        </td>
      </tr>
      <tr>
        <th>Highest Educational Qualification of Spouse</th>
        <td colspan="5" v-if="studentData?.marital_status">
          {{ studentData.marital_status.spouse_qualification }}
        </td>
      </tr>
      <tr>
        <th>Date of Marriage</th>
        <td v-if="studentData?.marital_status">
          {{ studentData.marital_status.marriage_date }}
        </td>
        <th>Place of Marriage</th>
        <td v-if="studentData?.marital_status">
          {{ studentData.marital_status.marriage_place }}
        </td>
        <th>Certificate No</th>
        <td v-if="studentData?.marital_status">
          {{ studentData.marital_status.marriage_cert_no }}
        </td>
      </tr>
      <tr>
        <th>Names and date of birth of each child</th>
        <td colspan="5" v-if="studentData?.marital_status">
          <ul class="list-group">
            <li v-for="(child, index) in studentData.marital_status.children" :key="index" class="list-group-item">
              <b>Name:</b> {{ child.name }}, <b>Date of Birth:</b> {{ child.date_of_birth }}
            </li>
          </ul>
        </td>
      </tr>
      <tr>
        <th>If admitted, do you plan to come for study with your family?</th>
        <td colspan="5" v-if="studentData?.marital_status">
          {{ studentData.marital_status.come_with_family }}
        </td>
      </tr>
      </tbody>
    </table>
  </div>

  <!-- Educational Qualifications -->
  <div class="mb-5">
    <h5 class="text-theme">Educational Qualifications</h5>
    <hr>
    <div class="card mb-3">
      <div class="card-body">
        <!-- <h6 class="card-title"><i class="fas fa-university me-2"></i>O'Level Result</h6> -->

        
        <div class="table-responsive">
          <table class="table table-bordered">
            <thead>
              <tr>
                <th colspan="2" v-if="studentData?.education_qualification.first_sitting">
                  <strong>First Sitting - {{ studentData.education_qualification.first_sitting.examTypeName }}</strong>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>Exam Number</th>
                <td v-if="studentData?.education_qualification.first_sitting">
                  {{ studentData.education_qualification.first_sitting.examNo }}
                </td>
              </tr>
              <tr>
                <th>Exam Center</th>
                <td v-if="studentData?.education_qualification.first_sitting">
                  {{ studentData.education_qualification.first_sitting.examCenter }}
                </td>
              </tr>
              <tr>
                <th>Exam Year</th>
                <td v-if="studentData?.education_qualification.first_sitting">
                  {{ studentData.education_qualification.first_sitting.examYear }}
                </td>
              </tr>
            </tbody>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              <tr  v-if="studentData?.education_qualification.first_sitting" v-for="(result, index) in studentData.education_qualification.first_sitting.results" :key="index">
                <td>{{ result.subName }}</td>
                <td>{{ result.gradeName }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div class="table-responsive" v-if="studentData?.education_qualification.second_sitting && studentData.education_qualification.second_sitting.examTypeName">
          <table class="table table-bordered">
            <thead>
              <tr>
                <th colspan="2" v-if="studentData?.education_qualification.second_sitting">
                  <strong>Second Sitting - {{ studentData.education_qualification.second_sitting.examTypeName }}</strong>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th>Exam Number</th>
                <td v-if="studentData?.education_qualification.second_sitting">
                  {{ studentData.education_qualification.second_sitting.examNo }}
                </td>
              </tr>
              <tr>
                <th>Exam Center</th>
                <td v-if="studentData?.education_qualification.second_sitting">
                  {{ studentData.education_qualification.second_sitting.examCenter }}
                </td>
              </tr>
              <tr>
                <th>Exam Year</th>
                <td v-if="studentData?.education_qualification.second_sitting">
                  {{ studentData.education_qualification.second_sitting.examYear }}
                </td>
              </tr>
            </tbody>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Grade</th>
              </tr>
            </thead>
            <tbody>
              <tr v-if="studentData?.education_qualification.second_sitting" v-for="(result, index) in studentData.education_qualification.second_sitting.results" :key="index">
                <td>{{ result.subName }}</td>
                <td>{{ result.gradeName }}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>

    <p>Post-secondary Education Institutions you have attended</p>
    <table class="table table-bordered" v-if="studentData?.post_secondary_education">
      <thead>
        <tr>
          <th>Institution Name</th>
          <th>Years Attended</th>
          <th>Year of Graduation</th>
          <th>Degree/Classification</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="(post, index) in studentData.post_secondary_education" :key="index">
          <td>{{ post.institution }}</td>
          <td>{{ post.year_attended }}</td>
          <td>{{ post.year_of_graduation }}</td>
          <td>{{ post.degree_classification }}</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- Other Sections Repeating the Same Pattern -->
  <div class="mb-5">
    <h5 class="text-theme">Programme</h5>
    <hr>
    <table class="table table-bordered">
      <tbody>
        <tr>
        <th>Programme of Study</th>
        <td colspan="5" v-if="studentData?.program_and_ministerial_interest">
          {{ studentData.program_and_ministerial_interest.program_of_study }}
        </td>
      </tr>
      </tbody>
    </table>
  </div>

  <div class="mb-5">
    <h5 class="text-theme">Ministerial Interest or Experience</h5>
    <hr>
    <table class="table table-bordered">
      <tbody>
        <tr>
        <th>What is your vocational goal? Circle one:</th>
        <td colspan="5" v-if="studentData?.program_and_ministerial_interest">
          {{ studentData.program_and_ministerial_interest.vocational_goal }}
        </td>
      </tr>
      <tr>
        <th>Other</th>
        <td colspan="5" v-if="studentData?.program_and_ministerial_interest">
          {{ studentData.program_and_ministerial_interest.other_vocational_gaol }}
        </td>
      </tr>
      <tr>
        <th>Have you had any ministerial Training before?</th>
        <td colspan="5" v-if="studentData?.program_and_ministerial_interest">
          {{ studentData.program_and_ministerial_interest.ministerial_training_before }}
        </td>
      </tr>
      </tbody>
    </table>
    <div class="table-responsive" v-if="studentData?.program_and_ministerial_interest && studentData.program_and_ministerial_interest.ministerial_training_before == 'Yes'">
      <table class="table table-bordered">
      <thead>
        <tr>
          <th>Institution Name</th>
          <th>From</th>
          <th>To</th>
          <th>Date Licensed to Preach</th>
          <th>Date of Ordination</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>{{ studentData.program_and_ministerial_interest.training_institution_name }}</td>
          <td>{{ studentData.program_and_ministerial_interest.training_year_from }}</td>
          <td>{{ studentData.program_and_ministerial_interest.training_year_to }}</td>
          <td>{{ studentData.program_and_ministerial_interest.date_licensed_to_preach }}</td>
          <td>{{ studentData.program_and_ministerial_interest.date_of_ordination }}</td>
        </tr>
      </tbody>
    </table>
    </div>
  </div>

  <div class="mb-5">
    <h5 class="text-theme">For Baptists</h5>
    <hr>
    <table class="table table-bordered">
      <tbody>
        <tr>
        <th>Are you willing to cooperate with and support the churches and Agencies of the Nigerian Baptist Convention after training?</th>
          <td colspan="5" v-if="studentData?.baptist_non_baptists">
            {{ studentData.baptist_non_baptists.cooperate_with_convention }}
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <div class="mb-5">
    <h5 class="text-theme">For Non-Baptists</h5>
    <hr>
    <table class="table table-bordered">
			<thead>
				<tr>
					<th>Name of your Church and Denomination</th>
					<td colspan="5" v-if="studentData?.baptist_non_baptists">
            {{ studentData.baptist_non_baptists.church_and_denomination }}
          </td>
				</tr>
				<tr>
          <th>Name and address of your Bishop, Superintendent, District Head or General Overseer etc</th>
          <td colspan="5" v-if="studentData?.baptist_non_baptists">
            {{ studentData.baptist_non_baptists.name_and_address_of_bishop }}
          </td>
        </tr>
				<tr>
          <th>Will your denomination sponsor your training here in Seminary?</th>
          <td colspan="5" v-if="studentData?.baptist_non_baptists">
            {{ studentData.baptist_non_baptists.sponsor_by_church }}
          </td>
        </tr>
			</thead>
      
    </table>
  </div>

  <div class="mb-5">
    <h5 class="text-theme">Financial Support</h5>
    <hr>
    <div class="table-responsive" v-if="studentData?.other_data && studentData.other_data.financial_support == 'Yes'">
      <table class="table table-bordered">
      <thead>
        <tr>
          <th>Financial Resources</th>
          <td colspan="5" v-if="studentData?.other_data">
            {{ studentData.other_data.financial_resources }}
          </td>
        </tr>
      </thead>
    </table>
    </div>
    <div class="table-responsive" v-if="studentData?.other_data && studentData.other_data.financial_support == 'No'">
      <table class="table table-bordered">
      <thead>
        <tr>
          <th>Financial Resources</th>
          <td colspan="5" v-if="studentData?.other_data">
            {{ studentData.other_data.no_financial_support }}
          </td>
        </tr>
      </thead>
    </table>
    </div>
  </div>

  <div class="mb-5">
    <h5 class="text-theme">Entrance Examination Center</h5>
    <hr>
    <table class="table table-bordered">
			<thead>
				<tr>
          <th>Entrance Examination Center</th>
          <td colspan="5" v-if="studentData?.other_data">
            {{ studentData.other_data.entrance_exam_centre }}
          </td>
        </tr>
			</thead>
    </table>
  </div>

  <div class="mb-5">
    <h5 class="text-theme">Documents</h5>
    <div class="table-responsive">
      <table class="table table-bordered" id="documentsTable">
      <thead>
          <tr>
          <th>Document Type</th>
          <th>View</th>
          </tr>
      </thead>

        <tbody>
        <tr v-for="(doc, index) in documents" :key="index">
          <td>{{ doc.doc_type }}</td>
          <td>
            <a :href="doc.url" target="_blank">View</a>
          </td>
        </tr>
      </tbody>

      </table>
    
  </div>
  </div>

  <div class="mb-5">
    <h5 class="text-theme">Pledge and Data Certification</h5>
    <hr>
    <table class="table table-bordered">
			<thead>
				<tr>
          <th>If I am accepted, I pledge to obey all the rules and regulations of the Seminary</th>
          <td colspan="5" v-if="studentData?.other_data">
            {{ studentData.other_data.regulation == '1' ? 'Yes' : 'No' }}</td>
        </tr>
        <tr>
          <th>I certify that all above information is true and accurate </th>
          <td colspan="5" v-if="studentData?.other_data">
            {{ studentData.other_data.certify == '1' ? 'Yes' : 'No' }}</td>
        </tr>
			</thead>
    </table>
  </div>

	</div>
  
</template>

<script setup>
import WelcomeData from '@/components/views/std_portal/includes/WelcomeData.vue';
import { defineComponent, onMounted, computed, watch, ref } from 'vue'
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import Swal from 'sweetalert2';

defineComponent ({ name: "ProfileView" });
const store = useStore()
const router = useRouter()
const admissionData = computed(() => store.getters["app/auth/admissionData"])
const hasPaidForForm = admissionData.value?.has_paid
const user = computed(() => store.getters['app/auth/self']);
const userData = user.value
const error = computed(() => store.getters['app/error'])
const isLoading = computed(() => store.getters["app/dashboard/isLoading"])
const studentData = ref(null)
const completedRegistration = computed(() => admissionData.value === false);
const dataFromStore = store.getters["app/dashboard/studentData"];
const documents = ref([])

const getStudentData = async() => {
  try {
    const admission_id = userData.value.admission_id

		const response = await store.dispatch("app/dashboard/getStudentData", admission_id)
		if (response){
			studentData.value = response.data
		} 
	} catch (error) {
    store.commit("app/setError", error.response?.data ? error.response?.data : error || "An error occurred.");
	}
}

const getDocumentData = async() => {
  try {
		const response = await store.dispatch("app/dashboard/fetchDocument")
		if (response){
			documents.value = response.data
		} 
	} catch (error) {
    store.commit("app/setError", error.response?.data ? error.response?.data : error || "An error occurred.");
	}
}

const reloadStudentData = async() => {
  await getStudentData(admission_id)
}

if (dataFromStore) {
  studentData.value = dataFromStore
} else {
  getStudentData();
}

onMounted(async()=>{
  if (hasPaidForForm == false){
      Swal.fire({
        title: 'Payment not done yet',
        text: "Redirecting to form payment page...",
        icon: "error",
        timer: 3000,
        showConfirmButton: false,
      });

      setTimeout(() => {
        router.push("/student/payment/application-form/initiate");
      }, 3000);
  }
  getDocumentData(admission_id)
})
</script>

<style scoped>
table th {
  font-weight: bold !important;
}
table td {
  font-family:'Courier New', Courier, monospace;
}
</style>
