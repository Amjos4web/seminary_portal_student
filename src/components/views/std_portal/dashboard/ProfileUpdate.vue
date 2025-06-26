<template>
  <div class="container">
  	<h1 class="h3 mb-4">Complete Registration</h1>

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
		<!-- <div class="mt-5 mb-3">
			<div class="scrolling-text-container">
				<span class="scrolling-text">This is the scrolling text using Bootstrap 5 and CSS animation. It scrolls continuously from right to left.</span>
			</div>
		</div> -->
		
			<div class="tab-pane fade show active">
				<div class="text-center">
					
						<div class="text-center mb-2">
						<img
							:src="userData?.passport ? userData.passport + '?t=' + Date.now() : '/images/avatar.png'"
							alt="Profile Image"
							class="img-fluid rounded-circle shadow"
							width="120"
						/>
					</div>
						
							<button 
							class="btn btn-success btn-sm mb-5"
							@click="openUploadModal"
							>
								Change Profile Picture
							</button>
					
					
				</div>
				<form @submit.prevent="saveBioData">
					<div class="bio-data scroll-target" id="bioData">
					<div class="mt-5">
					<h5>Personal Information</h5>
					<p class="text-muted">Please fill in the details below to complete your Bio-Data</p>
				</div>
				<hr>
				
				<div class="row">
					<div class="col-4 col-md-4 col-sm-12 col-lg-4">
						<div class="mb-3">
							<label for="surName" class="form-label">Surname</label><label class="required">*</label>
							<input type="text" class="form-control" v-model="bio_data_form.last_name">
							<span class="error-message" v-if="errors.last_name || v$.last_name.$error">{{ errors.last_name || v$.last_name.$errors[0].$message}}</span>
						</div>
					</div>
					<div class="col-4 col-md-4 col-sm-12 col-lg-4">
						<div class="mb-3">
							<label for="firstName" class="form-label">First Name</label><label class="required">*</label>
							<input type="text" class="form-control" v-model="bio_data_form.first_name">
							<span class="error-message" v-if="errors.first_name || v$.first_name.$error">{{ errors.first_name || v$.first_name.$errors[0].$message}}</span>
						</div>
					</div>
					<div class="col-4 col-md-4 col-sm-12 col-lg-4">
						<div class="mb-3">
							<label for="middle name" class="form-label">Middle Name</label><label class="required">*</label>
							<input type="text" class="form-control" v-model="bio_data_form.middle_name">
							<span class="error-message" v-if="errors.middle_name || v$.middle_name.$error">{{ errors.middle_name || v$.middle_name.$errors[0].$message }}</span>
						</div>
					</div>
				</div>
				<div class="row">
					<div class="col-12 col-md-12 col-sm-12 col-lg-12">
						<div class="mb-3">
							<label for="date of birth" class="form-label">Date of Birth</label><label class="required">*</label>
							<input type="date" class="form-control" v-model="bio_data_form.date_of_birth">
							<span class="error-message" v-if="errors.date_of_birth || v$.date_of_birth.$error">{{ errors.date_of_birth || v$.date_of_birth.$errors[0].$message}}</span>
						</div>
					</div>
				</div>
				<div class="row">
					<div class="col-4 col-md-4 col-sm-12 col-lg-4">
						<div class="mb-3">
							<label for="home town" class="form-label">Home Town</label><label class="required">*</label>
							<input type="text" class="form-control" v-model="bio_data_form.home_town">
							<span class="error-message" v-if="errors.home_town || v$.home_town.$error">{{ errors.home_town || v$.home_town.$errors[0].$message}}</span>
						</div>
					</div>
					<div class="col-4 col-md-4 col-sm-12 col-lg-4">
						<div class="mb-3">
							<label for="state of origin" class="form-label">State of Orign</label><label class="required">*</label>
							<select class="form-control" v-model="bio_data_form.state_of_origin">
								<option value="">Select your state of origin</option>
								<option v-for="name in statesOfOriginNames" :key="name" :value="name">
									{{ name }}
								</option>
							</select>
							<span class="error-message" v-if="errors.state_of_origin || v$.state_of_origin.$error">{{ errors.state_of_origin || v$.state_of_origin.$errors[0].$message}}</span>
						</div>
					</div>
					<div class="col-4 col-md-4 col-sm-12 col-lg-4">
						<div class="mb-3">
							<label for="country" class="form-label">Country</label><label class="required">*</label>
							<select v-model="bio_data_form.country" class="form-control">
								<option value="">Select your country</option>
								<option v-for="name in countryNames" :key="name" :value="name">
									{{ name }}
								</option>
							</select>
							<span class="error-message" v-if="errors.country || v$.country.$error">{{ errors.country || v$.country.$errors[0].$message}}</span>
						</div>
					</div>
				</div>
				<div class="row">
					<div class="col-6 col-md-12 col-sm-12 col-lg-6">
						<div class="mb-3">
							<label for="gender" class="form-label">Gender</label><label class="required">*</label>
							<select v-model="bio_data_form.gender" class="form-control">
								<option value="">Select your gender</option>
								<option value="Male">Male</option>
								<option value="Female">Female</option>
							</select>
							<span class="error-message" v-if="errors.gender || v$.gender.$error">{{ errors.gender || v$.gender.$errors[0].$message}}</span>
						</div>
					</div>
					<div class="col-6 col-md-12 col-sm-12 col-lg-6">
						<div class="mb-3">
							<label for="preset postal address" class="form-label">Present Postal Address</label>
							<input type="text" class="form-control" v-model="bio_data_form.postal_address">
							<span class="error-message" v-if="errors.postal_address">{{ errors.postal_address }}</span> 
						</div>
					</div>
				</div>
				<div class="row">
					<div class="col-12 col-md-12 col-sm-12 col-lg-12">
						<div class="mb-3">
							<label for="languages" class="form-label">Language(s) Spoken</label>
							<p class="text-muted"><small>Separate each langauge by comma or a new line</small></p>
							<textarea v-model="languagesInput" cols="10" rows="10" class="form-control"></textarea>
							<span class="error-message" v-if="errors.languages || v$.languages.$error">{{ errors.languages || v$.languages.$errors[0].$message}}</span> 
						</div>
					</div>
				</div>
					
				<div class="row">
					<div class="col-6 col-md-6 col-sm-12 col-lg-6">
						<div class="mb-3">
							<label for="permanent home address" class="form-label">Permanent Home Address</label>
							<input type="text" class="form-control" v-model="bio_data_form.home_address">
							<span class="error-message" v-if="errors.home_address || v$.home_address.$error">{{ errors.home_address || v$.home_address.$errors[0].$message}}</span>
						</div>
					</div>
					<div class="col-6 col-md-6 col-sm-12 col-lg-6">
						<div class="mb-3">
							<label for="phone no" class="form-label">Phone No</label><label class="required">*</label>
							<input type="text" class="form-control" v-model="bio_data_form.phone">
							<span class="error-message" v-if="errors.phone || v$.phone.$error">{{ errors.phone || v$.phone.$errors[0].$message}}</span>
						</div>
					</div>
				</div>
			
				<div class="text-center">
					<input type="submit" class="btn btn-success next-btn pull-left" value="Save">
				</div>
					</div>
				</form>
				
				<div class="chrsitian-experience" id="experience">
					<div class="mt-5">
					<h5>Christian Experience</h5>
				</div>
				<hr>
				<form @submit.prevent="saveChristianExperience">
					<div class="row">
					<div class="col-12 col-md-12 col-sm-12 col-lg-12">
						<div class="mb-3">
							<label for="" class="form-label">When did you accept Jesus Chirst as your Lord and Saviour?</label><label class="required">*</label>
							<input type="date" class="form-control" v-model="christian_exp_form.accept_jesus_date">
							<span class="error-message" v-if="errors.accept_jesus_date || v2$.accept_jesus_date.$error">{{ errors.accept_jesus_date || v2$.accept_jesus_date.$errors[0].$message}}</span>
						</div>
					</div>
				</div>
				<div class="row">
					<div class="col-6 col-md-6 col-sm-12 col-lg-6">
						<div class="mb-3">
							<label for="" class="form-label">Where</label><label class="required">*</label>
							<input type="text" class="form-control" v-model="christian_exp_form.where_accept_jesus">
							<span class="error-message" v-if="errors.where_accept_jesus || v2$.where_accept_jesus.$error">{{ errors.where_accept_jesus || v2$.where_accept_jesus.$errors[0].$message}}</span>
						</div>
					</div>
				
					<div class="col-6 col-md-6 col-sm-12 col-lg-6">
						<div class="mb-3">
							<label for="" class="form-label">By Whom</label><label class="required">*</label>
							<input type="text" class="form-control" v-model="christian_exp_form.who_lead_you_to_christ">
							<span class="error-message" v-if="errors.who_lead_you_to_christ || v2$.who_lead_you_to_christ.$error">{{ errors.who_lead_you_to_christ || v2$.who_lead_you_to_christ.$errors[0].$message}}</span> 
						</div>
					</div>
				</div>
				<div class="row">
					<div class="col-12 col-md-12 col-sm-12 col-lg-12">
						<div class="mb-3">
							<label for="" class="form-label">Give the name and address of your present Church</label><label class="required">*</label>
							<input type="text" class="form-control" v-model="christian_exp_form.name_and_address_of_present_church">
							<span class="error-message" v-if="errors.name_and_address_of_present_church || v2$.name_and_address_of_present_church.$error">{{ errors.phone || v2$.name_and_address_of_present_church.$errors[0].$message}}</span> 
						</div>
					</div>
				</div>
				<div class="row">
					<div class="col-12 col-md-12 col-sm-12 col-lg-12">
						<div class="mb-3">
							<label for="" class="form-label">Name of Pastor/Leader</label><label class="required">*</label>
							<input type="text" class="form-control" v-model="christian_exp_form.pastor_or_leader_name">
							<span class="error-message" v-if="errors.pastor_or_leader_name || v2$.pastor_or_leader_name.$error">{{ errors.phone || v2$.pastor_or_leader_name.$errors[0].$message}}</span> 
						</div>
					</div>
				</div>
					<div class="text-center">
						<input type="submit" class="btn btn-success next-btn pull-left" value="Save">
					</div>
				</form>
				</div>
				
				<div class="marital-status scroll-target" id="maritalStatus">
					<div class="mt-5">
					<h5>Marital Status</h5>
				</div>
				<hr>
				<form @submit.prevent="saveMaritalStatus">
					<div class="row">
					<div class="col-12 col-md-12 col-sm-12 col-lg-12">
						<div class="mb-3">
							<label for="marital status" class="form-label">Marital Status</label><label class="required">*</label>
							<select v-model="marital_status_form.status" class="form-control">
								<option value="">Select your marital</option>
								<option value="Single">Single</option>
								<option value="Married">Married</option>
							</select>
							<span class="error-message" v-if="errors.status || v3$.status.$error">{{ errors.status || v3$.status.$errors[0].$message}}</span> 
						</div>
					</div>
				</div>
				<div class="row">
					<div class="col-6 col-md-6 col-sm-12 col-lg-6">
						<div class="mb-3">
							<label for="" class="form-label">Name of Spouse</label>
							<input type="text" class="form-control" v-model="marital_status_form.spouse_name">
							<span class="error-message" v-if="errors.spouse_name">{{ errors.spouse_name }}</span>  
						</div>
					</div>
				
					<div class="col-6 col-md-6 col-sm-12 col-lg-6">
						<div class="mb-3">
							<label for="" class="form-label">Date of Birth of Spouse</label>
							<input type="date" class="form-control" v-model="marital_status_form.spouse_date_of_birth">
							<span class="error-message" v-if="errors.spouse_date_of_birth">{{ errors.spouse_date_of_birth }}</span> 
						</div>
					</div>
				</div>
				<div class="row">
					<div class="col-12 col-md-12 col-sm-12 col-lg-12">
						<div class="mb-3">
							<label for="marital status" class="form-label">Highest Educational Qualification of Spouse</label>
							<select v-model="marital_status_form.spouse_qualification" class="form-control">
								<option value="">Select your spouse highest educational qualification</option>
								<option value="Diploma">Diploma</option>
								<option value="B.Sc">B.Sc</option>
								<option value="M.sc">M.Sc</option>
								<option value="SSCE">SSCE</option>
							</select>
							<span class="error-message" v-if="errors.spouse_qualification ">{{ errors.spouse_qualification }}</span>  
						</div>
					</div>
				</div>
				<div class="row">
					<p class="text-muted">Record of Marriage by ordinance:</p>
					<div class="col-6 col-md-6 col-sm-12 col-lg-6">
						<div class="mb-3">
							<label for="" class="form-label">Date of Marriage</label>
							<input type="date" class="form-control" v-model="marital_status_form.marriage_date">
							<span class="error-message" v-if="errors.marriage_date ">{{ errors.marriage_date }}</span>  
						</div>
					</div>
				
					<div class="col-6 col-md-6 col-sm-12 col-lg-6">
						<div class="mb-3">
							<label for="" class="form-label">Place of Marriage</label>
							<input type="text" class="form-control" v-model="marital_status_form.marriage_place">
							<span class="error-message" v-if="errors.marriage_place ">{{ errors.marriage_place }}</span> 
						</div>
					</div>
				</div>
				<div class="row">
					<div class="col-12 col-md-12 col-sm-12 col-lg-12">
						<div class="mb-3">
							<label for="" class="form-label">Certificate No</label>
							<input type="text" class="form-control" v-model="marital_status_form.marriage_cert_no">
							<span class="error-message" v-if="errors.marriage_cert_no ">{{ errors.marriage_cert_no }}</span>  
						</div>
					</div>
				</div>
				<div class="row">
					<div class="d-flex justify-content-between align-items-center">
									<label class="form-label">Names and date of birth of each child</label>
									
								</div>
							
					  <div class="col-4 col-md-4">
							<div class="mb-3">
									<div class="input-group mb-2">
										<input
											type="text"
											class="form-control"
											placeholder="Enter child's name"
											v-model="newChildName"
										/>
										
									</div>
							</div>
						</div>
						<div class="col-4 col-md-4">
							<div class="mb-3">
									<div class="input-group mb-2">
										<input
											type="date"
											class="form-control"
											placeholder="Enter child's DOB"
											v-model="newChildDateOfBirth"
										/>
										
									</div>
									<span class="error-message" v-if="errors.children">{{ errors.children }}</span> 
							</div>
						</div>
						<div class="col-4 col-md-4" :style="{textAlign: 'right'}">
							<div class="mb-3 pull-right">
										<button type="button" class="btn btn-secondary btn-sm mb-30" @click="addChild">Add Child</button>
										<!-- Display added children -->
										
									</div>
							</div>
						
						<div v-for="(child, index) in marital_status_form.children" :key="index" class="input-group mb-2 mt-3">
							<input type="text" class="form-control" :value="child.name" disabled />
							<input type="date" class="form-control" :value="child.date_of_birth" disabled />
							<button type="button" class="btn btn-danger btn-sm" @click="removeChild(index)">
								Remove
							</button>
						</div>

						
				</div>
			
				<div class="row">
					<div class="col-12 col-md-12 col-sm-12 col-lg-12">
						<div class="mb-3">
							<label for="" class="form-label">If admitted, do you plan to come for study with your family?</label>
							<select v-model="marital_status_form.come_with_family" class="form-control">
								<option value="Yes">Yes</option>
								<option value="No">No</option>
							</select>
						
							<span class="error-message" v-if="errors.come_with_family || v3$.come_with_family.$error">{{ errors.come_with_family || v3$.come_with_family.$errors[0].$message}}</span> 
						</div>
					</div>
				</div>
				<div class="text-center">
						<input type="submit" class="btn btn-success next-btn pull-left" value="Save">
					</div>
				</form>
				
				</div>

				<form @submit.prevent="saveEducationQualification">
					<div class="educational scroll-target" id="educationQualification">
					<div class="mt-5">
					<h5>Educational Qualifications</h5>
				</div>
				<hr>

				<div class="row">  
					<div class="col-md-8 m-auto mb-5">
						<label>Number of Exam Sitting(s)</label>
						<select v-model="examForm.sittings" class="form-control">
						<option value="1">1</option>
						<option value="2">2</option>
					</select>
					</div>
					<!-- First Sitting Table -->
					<template v-if="examForm.sittings >= 1">
						<div class="mb-4">
							<h5>First Sitting Details</h5>
							<div class="row mb-3">
								<div class="col-md-3">
									<label>Exam Number</label>
									<input type="text" class="form-control" v-model="examForm.first_sitting.examNo" />
									<span class="error-message" v-if="errors.examNo || v11$.first_sitting.examNo.$error">{{ errors.examNo || v11$.first_sitting.examNo.$errors[0].$message}}</span> 
								</div>
								<div class="col-md-3">
									<label>Exam Type</label>
									<select class="form-control" v-model="examForm.first_sitting.examTypeId">
										<option disabled value="">Select</option>
										<option v-for="et in examTypes" :key="et.id" :value="et.id">{{ et.name }}</option>
									</select>
									<span class="error-message" v-if="errors.examTypeId || v11$.first_sitting.examTypeId.$error">{{ errors.examTypeId || v11$.first_sitting.examTypeId.$errors[0].$message}}</span> 
								</div>
								<div class="col-md-3">
									<label>Exam Center</label>
									<input type="text" class="form-control" v-model="examForm.first_sitting.examCenter" />
									<span class="error-message" v-if="errors.examCenter || v11$.first_sitting.examCenter.$error">{{ errors.examCenter || v11$.first_sitting.examCenter.$errors[0].$message}}</span> 
								</div>
								<div class="col-md-3">
									<label>Exam Year</label>
									<select class="form-control" v-model="examForm.first_sitting.examYear">
										<option disabled value="">Select</option>
										<option v-for="year in sessionList" :key="year" :value="year">{{ year }}</option>
									</select>
									<span class="error-message" v-if="errors.examYear || v11$.first_sitting.examYear.$error">{{ errors.examYear || v11$.first_sitting.examYear.$errors[0].$message}}</span> 
								</div>
							</div>
							<div class="row">
						<div class="d-flex justify-content-between align-items-center">
								</div>
							<div class="col-12">
								<span class="text-danger">{{ subjectGradeError }}</span>
							</div>
								<div class="col-4 col-md-4">
									<div class="mb-3">
											<div class="input-group mb-2">
												<select v-model="newSubject" class="form-control">
												<SubjectOptions :subjects="subjects" />
											</select>
												 <span v-if="v11$.first_sitting.results.$error" class="error-message">
												{{ v11$.first_sitting.results.$errors[0].$message }}
											</span>
											</div>
									</div>
								</div>
								<div class="col-4 col-md-4">
									<div class="mb-3">
											
											<select v-model="newGrade" class="form-control">
												<GradeOptions :grades="grades" />
											</select>
											 <span v-if="v11$.first_sitting.results.$error" class="error-message">
											{{ v11$.first_sitting.results.$errors[0].$message }}
										</span>
									</div>
								</div>
							<div class="col-4 col-md-4" :style="{textAlign: 'right'}">
								<div class="mb-3 pull-right">
											<button type="button" class="btn btn-secondary btn-sm mb-30" @click="addResultFirstSitting">Add Result</button>
											<!-- Display added children -->
											
										</div>
								</div>

								
						</div>
						<div class="table-responsive">
							<h6>Submitted First Sitting Results</h6>
							<table class="table table-bordered">
								<thead>
									<tr>
										<th>S/N</th>
										<th>Subject</th>
										<th>Grade</th>
										<th>Remove</th>
									</tr>
								</thead>
								<tbody>
									<tr v-for="(result, index) in examForm.first_sitting.results" :key="'f-' + index">
										<td>{{ index + 1 }}</td>
										<td>{{ getSubjectName(result.subject_id) }}</td>
										<td>{{ getGradeName(result.grade_id) }}</td>
										<td>
											<button type="button" class="btn btn-danger btn-sm" @click="removeResultFirstSitting(index)">
										Remove
									</button>
										</td>
									</tr>
								</tbody>
							</table>
							
						</div>
							
						</div>
					</template>

					<!-- Second Sitting Table -->
					<template v-if="examForm.sittings == 2">
						<div class="mb-4">
							<h5>Second Sitting Details</h5>
							<div class="row mb-3">
								<div class="col-md-3">
									<label>Exam Number</label>
									<input type="text" class="form-control" v-model="examForm.second_sitting.examNo" />
									<span class="error-message" v-if="errors.examNo || v11$.second_sitting.examNo.$error">{{ errors.examNo || v11$.second_sitting.examNo.$errors[0].$message}}</span> 
								</div>
								<div class="col-md-3">
									<label>Exam Type</label>
									<select class="form-control" v-model="examForm.second_sitting.examTypeId">
										<option disabled value="">Select</option>
										<option v-for="et in examTypes" :key="et.id" :value="et.id">{{ et.name }}</option>
									</select>
									<span class="error-message" v-if="errors.examTypeId || v11$.second_sitting.examTypeId.$error">{{ errors.examTypeId || v11$.second_sitting.examTypeId.$errors[0].$message}}</span> 
								</div>
								<div class="col-md-3">
									<label>Exam Center</label>
									<input type="text" class="form-control" v-model="examForm.second_sitting.examCenter" />
									<span class="error-message" v-if="errors.examCenter || v11$.second_sitting.examCenter.$error">{{ errors.examCenter || v11$.second_sitting.examCenter.$errors[0].$message}}</span> 
								</div>
								<div class="col-md-3">
									<label>Exam Year</label>
									<select class="form-control" v-model="examForm.second_sitting.examYear">
										<option disabled value="">Select</option>
										<option v-for="year in sessionList" :key="year" :value="year">{{ year }}</option>
									</select>
									<span class="error-message" v-if="errors.examYear || v11$.second_sitting.examYear.$error">{{ errors.examYear || v11$.second_sitting.examYear.$errors[0].$message}}</span> 
								</div>
							</div>

						<div class="row">
						<div class="d-flex justify-content-between align-items-center">
								</div>
								<div class="col-12">
								<span class="text-danger">{{ subjectGradeError }}</span>
							</div>
								<div class="col-4 col-md-4">
									<div class="mb-3">
											<div class="input-group mb-2">
												<select v-model="newSubject" class="form-control">
												<SubjectOptions :subjects="subjects" />
											</select>
												 <span v-if="v11$.second_sitting.results.$error" class="error-message">
												{{ v11$.second_sitting.results.$errors[0].$message }}
											</span>
											</div>
									</div>
								</div>
								<div class="col-4 col-md-4">
									<div class="mb-3">
											<select v-model="newGrade" class="form-control">
												<GradeOptions :grades="grades" />
											</select>
											 <span v-if="v11$.second_sitting.results.$error" class="error-message">
											{{ v11$.second_sitting.results.$errors[0].$message }}
										</span>
									</div>
								</div>
							<div class="col-4 col-md-4" :style="{textAlign: 'right'}">
								<div class="mb-3 pull-right">
											<button type="button" class="btn btn-secondary btn-sm mb-30" @click="addResultSecondSitting">Add Result</button>
											<!-- Display added children -->
											
										</div>
								</div>

								
						</div>
						<div class="table-responsive">
							<h6>Submitted Second Sitting Results</h6>
							<table class="table table-bordered">
								<thead>
									<tr>
										<th>S/N</th>
										<th>Subject</th>
										<th>Grade</th>
										<th>Remove</th>
									</tr>
								</thead>
								<tbody>
									<tr v-for="(result, index) in examForm.second_sitting.results" :key="'s-' + index">
										<td>{{ index + 1 }}</td>
										<td>{{ getSubjectName(result.subject_id) }}</td>
										<td>{{ getGradeName(result.grade_id) }}</td>
										<td>
											<button type="button" class="btn btn-danger btn-sm" @click="removeResultSecondSitting(index)">
										Remove
									</button>
										</td>
									</tr>
								</tbody>
							</table>
							
						</div>
							 
						</div>
					</template>

				</div>
				<div class="text-center mb-3" v-if="examForm.sittings == '1' || examForm.sittings == '2'">
							<!-- Submit Button -->
							<input type="submit" class="btn btn-success btn-sm" value="Submit Result(s)">
						</div>
				</div>
				</form>
			
					<p class="text-muted c-p"></p> 
					<form @submit.prevent="savePostSecondaryEduQua">
						<div class="post-education-qualification scroll-target" id="postSecondaryEducation">
							<div class="mt-5">
								<h5>Post-secondary Education Institutions you have attended</h5>
							</div>
							<hr>
								<div class="qualification-entry row g-2 align-items-end mb-3">
							<div class="col-md-3">
								<label class="form-label">Institution Name</label>
								<input type="text" v-model="newInstitutionName" class="form-control" placeholder="e.g., University of XYZ">
							</div>
							<div class="col-md-3">
								<label class="form-label">Years Attended</label>
								<input type="text" v-model="newYearAttended" class="form-control" placeholder="e.g., 2015-2019">
							</div>
							<div class="col-md-2">
								<label class="form-label">Year of Graduation</label>
								<input type="text" v-model="newYearOfGraduation" class="form-control" placeholder="e.g., 2019">
							</div>
							<div class="col-md-3">
								<label class="form-label">Diploma/Degree & Classification</label>
								<input type="text" v-model="newCertification" class="form-control" placeholder="e.g., First Class">
							</div>
							<div class="col-md-1">
								<button type="button" class="btn btn-secondary btn-sm" @click="addEducationQua">Add</button>
							</div>
						
						
					</div>
					

					<!-- Table -->
					<h6>Submitted Qualifications</h6>
					<div class="table-responsive">
						<table class="table table-bordered">
							<thead>
								<tr>
									<th>Institution Name</th>
									<th>Years Attended</th>
									<th>Year of Graduation</th>
									<th>Degree/Classification</th>
									<th>Actions</th>
								</tr>
							</thead>
							<tbody>
								<tr v-for="(qualification, index) in post_sec_edu_qua_form.payload" :key="index">
									<template v-if="editingIndex === index">
										<!-- Edit Mode -->
										<td><input type="text" class="form-control" v-model="editedQualification.institution" /></td>
										<td><input type="text" class="form-control" v-model="editedQualification.year_attended" /></td>
										<td><input type="text" class="form-control" v-model="editedQualification.year_of_graduation" /></td>
										<td><input type="text" class="form-control" v-model="editedQualification.degree_classification" /></td>
										<td>
											<button class="btn btn-success btn-sm mr-2" @click="confirmEdit(index)">Save</button>
											<button class="btn btn-warning btn-sm" @click="cancelEdit">Cancel</button>
										</td>
									</template>
									<template v-else>
										<!-- View Mode -->
										<td>{{ qualification.institution }}</td>
										<td>{{ qualification.year_attended }}</td>
										<td>{{ qualification.year_of_graduation }}</td>
										<td>{{ qualification.degree_classification }}</td>
										<td>
											<button class="btn btn-success btn-sm mr-2" @click="startEdit(index)">Edit</button>
											<button class="btn btn-danger btn-sm" @click="removeEducationQua(index)">Remove</button>
										</td>
									</template>
								</tr>
							</tbody>
						</table>
					</div>
					<div class="text-center mb-3">
							<!-- Submit Button -->
							<button type="submit" class="btn btn-success btn-sm">Submit Qualifications</button>
						
						</div>
						</div>
					</form> 
					
				</div>
				<form @submit.prevent="saveMinisterialTraining">
				<div class="program_of_study scroll-target" id="program">
					
					<div class="mt-5">
					<h5>Programme</h5>
				</div>
				<hr>
				<div class="row">
					<div class="col-12 col-md-12 col-sm-12 col-lg-12">
						<div class="mb-3">
							<label for="" class="form-label">Programme of Study</label>
							<select v-model="ministerial_training_form.program_of_study" class="form-control">
								<option value="">Select Program of Study</option>
								<option v-for="p in programs" :key="p.id" :value="p.id">{{ p.name }}</option>
							</select>
							<span class="error-message" v-if="errors.program_of_study || v5$.program_of_study.$error">{{ errors.program_of_study || v5$.program_of_study.$errors[0].$message}}</span>
						</div>
					</div>
				</div>
			</div>
				<div class="scroll-target" id="ministerialExperience">
					<div class="mt-5">
					<h5>Ministerial Interest Or Experience</h5>
				</div>
				<hr>
				<div class="row">
					<div class="col-6 col-md-6 col-sm-12 col-lg-6">
						<div class="mb-3">
							<label for="" class="form-label">What is your vocational goal?</label>
							<select v-model="ministerial_training_form.vocational_goal" class="form-control">
								<option value="">Select an Option</option>
								<option value="Pastor">Pastor</option>
								<option value="Missionary">Missionary</option>
								<option value="Religious Educator">Religious Educator</option>
								<option value="Bible Knowledge Teacher">Bible Knowledge Teacher</option>
								<option value="Denominational Worker">Denominational Worker</option>
								<option value="Church Musician">Church Musician</option>
								<option value="B.Th/B.A">B.Th/B.A</option>
								<option value="B.R.E">B.R.E.</option>
								<option value="B.C.M">B.C.M.</option>
							</select>
							<span class="error-message" v-if="errors.vocational_goal || v5$.vocational_goal.$error">{{ errors.vocational_goal || v5$.vocational_goal.$errors[0].$message }}</span>
						</div>
					</div>
			
					<div class="col-6 col-md-6 col-sm-12 col-lg-6">
						<div class="mb-3">
							<label for="" class="form-label">Other</label>
							<input type="text" class="form-control" v-model="ministerial_training_form.other_vocational_goal">
							
						</div>
					</div>
				</div>
				<div class="row">
					<div class="col-12 col-md-12 col-sm-12 col-lg-12">
						<div class="mb-3">
							<label for="" class="form-label">Have you had any ministerial Training before?</label>
							<select v-model="ministerial_training_form.ministerial_training_before" class="form-control">
								<option value="">Select an Option</option>
								<option value="Yes">Yes</option>
								<option value="No">No</option>
							</select>
							<span class="error-message" v-if="errors.ministerial_training_before || v5$.ministerial_training_before.$error">{{ errors.ministerial_training_before || v5$.ministerial_training_before.$errors[0].$message }}</span> 
						</div>
					</div>
				</div>
				<div class="qualification-entry row g-2 align-items-end mb-3"
				v-if="ministerial_training_form.ministerial_training_before === 'Yes'">
					<div class="col-md-3">
						<label class="form-label">Institution Name</label>
						<input type="text" v-model="ministerial_training_form.training_institution_name" class="form-control">
						<span class="error-message" v-if="errors.training_institution_name">{{ errors.training_institution_name}}</span>
					</div>
					<div class="col-md-3">
						<label class="form-label">From</label>
						<input type="date" v-model="ministerial_training_form.training_year_from" class="form-control">
						<span class="error-message" v-if="errors.training_year_from">{{ errors.training_year_from}}</span>
					</div>
					<div class="col-md-2">
						<label class="form-label">To</label>
						<input type="date" class="form-control" v-model="ministerial_training_form.training_year_to">
						<span class="error-message" v-if="errors.training_year_to">{{ errors.training_year_to}}</span>
					</div>
					<div class="col-md-2">
						<label class="form-label">Date Licensed to Preach</label>
						<input type="date" class="form-control" v-model="ministerial_training_form.date_licensed_to_preach">
						<span class="error-message" v-if="errors.date_licensed_to_preach">{{ errors.date_licensed_to_preach}}</span>
					</div>
					<div class="col-md-2">
						<label class="form-label">Date of Ordination</label>
						<input type="date" class="form-control" v-model="ministerial_training_form.date_of_ordination">
						<span class="error-message" v-if="errors.date_of_ordination">{{ errors.date_of_ordination}}</span>
					</div>
				</div>
				</div>
				
				<div class="text-center">
						<input type="submit" class="btn btn-success next-btn pull-left" value="Save">
					</div>
					</form>

				

				<div class="for-baptist scroll-target" id="baptistNonBaptist">
					<div class="mt-5">
					<h5>For Baptists</h5>
				</div>
				<hr>
				<form @submit.prevent="saveForBaptist">
					<div class="row">
					<div class="col-12 col-md-12 col-sm-12 col-lg-12">
						<div class="mb-3">
							<label for="" class="form-label">Are you willing to cooperate with and support the churches and Agencies of the Nigerian Baptist Convention after training?</label>
							<select v-model="for_baptist_form.cooperate_with_convention" class="form-control">
								<option value="">Select an Option</option>
								<option value="Yes">Yes</option>
								<option value="No">No</option>
							</select>
							<span class="error-message" v-if="errors.cooperate_with_convention || v6$.cooperate_with_convention.$error">{{ errors.cooperate_with_convention || v6$.cooperate_with_convention.$errors[0].$message }}</span>
						</div>
					</div>
				</div>
				<div class="text-center">
						<input type="submit" class="btn btn-success next-btn pull-left" value="Save">
					</div>
				</form>
				</div>
				<div class="row">
					<div class="col-12 col-md-12 col-sm-12 col-lg-12">
						<div class="mb-3">
							<label for="" class="form-label">Are you Baptist Member?</label>
							<select v-model="is_baptist_member" class="form-control">
								<option value="">Select an Option</option>
								<option value="Yes">Yes</option>
								<option value="No">No</option>
							</select>
							
						</div>
					</div>
				</div>
				<div class="for-non-baptist scroll-target" v-if="is_baptist_member == 'No'" id="baptistNonBaptist">
					<div class="mt-5">
					<h5>For Non-Baptists</h5>
				</div>
				<hr>
				<form @submit.prevent="saveForNonBaptist">
					<div class="row">
					<div class="col-12 col-md-12 col-sm-12 col-lg-12">
						<div class="mb-3">
							<label for="" class="form-label">Name of your Church and Denomination</label>
							<input type="text" class="form-control" v-model="for_non_baptist_form.church_and_denomination">
							<span class="error-message" v-if="errors.church_and_denomination || v7$.church_and_denomination.$error">{{ errors.church_and_denomination || v7$.church_and_denomination.$errors[0].$message }}</span> 
						</div>
					</div>
				</div>
				<div class="row">
					<div class="col-12 col-md-12 col-sm-12 col-lg-12">
						<div class="mb-3">
							<label for="" class="form-label">Name and address of your Bishop, Superintendent, District Head or General Overseer etc</label>
							<input type="text" class="form-control" v-model="for_non_baptist_form.name_and_address_of_bishop">
							<span class="error-message" v-if="errors.name_and_address_of_bishop || v7$.name_and_address_of_bishop.$error">{{ errors.name_and_address_of_bishop || v7$.name_and_address_of_bishop.$errors[0].$message }}</span>  
						</div>
					</div>
				</div>
				<div class="row">
					<div class="col-12 col-md-12 col-sm-12 col-lg-12">
						<div class="mb-3">
							<label for="" class="form-label">Will your denomination sponsor your training here in Seminary?</label>
							<select name="sponsorTraining" v-model="for_non_baptist_form.sponsor_by_church" class="form-control">
								<option value="">Select an Option</option>
								<option value="Yes">Yes</option>
								<option value="No">No</option>
							</select>
							<span class="error-message" v-if="errors.sponsor_by_church || v7$.sponsor_by_church.$error">{{ errors.sponsor_by_church || v7$.sponsor_by_church.$errors[0].$message }}</span> 
						</div>
					</div>
				</div>
				<div class="text-center">
						<input type="submit" class="btn btn-success next-btn pull-left" value="Save">
					</div>
				</form>
				
				</div>
				
				<div class="financial_support scroll-target" id="financialSupport">
					<div class="mt-5">
					<h5>Financial Support</h5>
				</div>
				<hr>
				<form @submit.prevent="saveFinancialSupport">
					<div class="row">
					<div class="col-12 col-md-12 col-sm-12 col-lg-12">
						<div class="mb-3">
							<label for="" class="form-label">If admitted, will you have the financial support needed during your course of study in this Institution?</label>
							<select  class="form-control" v-model="financial_support_form.financial_support">
								<option value="">Select an Option</option>
								<option value="Yes">Yes</option>
								<option value="No">No</option>
							</select>
								<span class="error-message" v-if="v8$.financial_support.$error">
  							{{ v8$.financial_support.$errors[0].$message }}
							</span>
						</div>
					</div>
				</div>
				
				<div class="mb-3" v-if="financial_support_form.financial_support === 'Yes'">
					<p class="text-muted c-p">If your answer is "Yes", list below your financial resources:</p>  
				<p class="text-muted c-p">(Please avoid general statement such "God will provide" since we believe that God is the ultimate provider of all good resources)</p>
					<textarea class="form-control" v-model="financial_support_form.financial_resources"></textarea>
					<span class="error-message" v-if="errors.financial_resources|| v8$.financial_resources.$error">{{ errors.financial_resources || v8$.financial_resources.$errors[0].$message }}</span>  
				</div>
				<div v-if="financial_support_form.financial_support === 'No'" class="mb-3">
					<p class="text-muted c-p">If your answer is "No", explain how you plan to get through financially:</p>   
				<textarea class="form-control" v-model="financial_support_form.no_financial_support"></textarea>
				<span class="error-message" v-if="errors.no_financial_support || v8$.no_financial_support.$error">{{ errors.no_financial_support || v8$.no_financial_support.$errors[0].$message }}</span> 
				</div>
				
				<div class="text-center">
						<input type="submit" class="btn btn-success next-btn pull-left" value="Save">
					</div>
				</form>
				</div>
				
				<div class="entrance-exam-center scroll-target" id="entranceExam">
					<div class="mt-5">
					<h5>Entrance Examination Centre</h5>
				</div>
				<hr>
				<form @submit.prevent="saveEntranceExamCenter">
					<div class="row">
					<div class="col-12 col-md-12 col-sm-12 col-lg-12">
						<div class="mb-3">
							<label for="" class="form-label">Select the centre where you want to write the entrance examination</label>
							<select v-model="entrance_exam_center_form.entrance_exam_centre" class="form-control">
								<option value="">Select an Option</option>
								<option value="Ogbomoso">Ogbomoso</option>
								<option value="Abuja">Abuja</option>
								<option value="Benin City">Benin City</option>
							</select>
							<span class="error-message" v-if="errors.entrance_exam_centre || v9$.entrance_exam_centre.$error">{{ errors.entrance_exam_centre || v9$.entrance_exam_centre.$errors[0].$message }}</span>
						</div>
					</div>
				</div>
				<div class="text-center">
						<input type="submit" class="btn btn-success next-btn pull-left" value="Save">
					</div>
				</form>
				</div>
				<div class="upload-document scroll-target" id="uploadDocument">
					<div class="mt-5">
					<h5>Upload Document</h5>
					</div>
					<hr>
					<div class="row">
						<div class="col-12 col-md-12 col-sm-12 col-lg-12">
							
							<h6>You need to upload Envelope, Birth Certifiacte and at least one result (Both image and PDF file is allowed) </h6>
							<!-- Upload Form -->
							<form @submit.prevent="uploadDocument">
									<div class="mb-3">
									<label for="documentName" class="form-label">Document Type</label>
									<select class="form-control" v-model="upload_document_form.doc_type">
										<option value="">Select Document Type</option>
										<option value="envelope">Official Envelopes</option>
										<option value="birth_certificate">Birth Certificate</option>
										<option value="o_level_result_first_sitting">O-Level Result First Sitting</option>
										<option value="o_level_result_second_sitting">O-Level Result Second Sitting</option>
									</select>
									<span class="error-message" v-if="errors.doc_type">{{ errors.doc_type }}</span>
									</div>
									<div class="mb-3">
									<label for="documentFile" class="form-label">Choose File</label>
									<input 
										type="file" 
										class="form-control"
										@change="previewDocument"
										accept=".jpg, .jpeg, .png, .pdf"
									/>
									<span class="error-message">{{ errorMsg }}</span>
									<span class="error-message" v-if="errors.document">{{ errors.document }}</span>
									</div>
									<div class="text-center mb-2">
										<div>
											{{ documentPreview }}
										</div>
									</div>
									<div class="text-center">
										<input type="submit" class="btn btn-success" value="Upload">
									</div>
									
							</form>

							
							<h6 class="mt-2">Uploaded Documents</h6>
							<!-- Table to show uploaded documents -->
							<div class="table-responsive">
									<table class="table table-bordered" id="documentsTable">
									<thead>
											<tr>
											<th>Document Type</th>
											<th>View</th>
											</tr>
									</thead>

										<tbody>
										<tr v-for="(doc, index) in uploadedDocuments" :key="index">
											<td>{{ doc.doc_type }}</td>
											<td>
												<a :href="doc.url" target="_blank">View</a>
											</td>
										</tr>
									</tbody>

									</table>
								
							</div>
						</div>
					</div>
					
				</div>
				
				<div class="applicant-pledge scroll-target" id="applicantPledge">
					<div class="mt-5">
					<h5>Pledge by Applicants</h5>
				</div>
				<hr>
				<form @submit.prevent="saveApplicantPledge">
					<div class="row">
					<div class="col-12 col-md-12 col-sm-12 col-lg-12">
						<div class="mb-3">
							<p><input 
								class="form-check-input" 
								type="checkbox" 
								v-model="applicant_pledge_form.regulation" 
								:true-value="1"
								>
							<label class="form-check-label" for="flexCheckDefault">&nbsp;
								If I am accepted, I pledge to obey all the rules and regulations of the Seminary
							</label></p>
							<span class="error-message" v-if="errors.regulation || v10$.regulation.$error">{{ errors.regulation || v10$.regulation.$errors[0].$message }}</span>
							<p><input 
								class="form-check-input" 
								type="checkbox" 
								v-model="applicant_pledge_form.certify" 
								:true-value="1"
								>
							<label class="form-check-label" for="flexCheckDefault">&nbsp;
								I certify that all above information is true and accurate 
							</label></p>
							<span class="error-message" v-if="errors.certify || v10$.certify.$error">{{ errors.certify || v10$.certify.$errors[0].$message }}</span>
						</div>
					</div>
				</div>
				<div class="text-center">
						<input type="submit" class="btn btn-success next-btn pull-left" value="Save">
					</div>
				</form>
				</div>
				
				<div class="alert alert-info mt-5 text-center">
					<h4>Important Notice</h4>
					<p>Please check through the information you already saved before submitting finally. You won't be able to edit your data again after the final submission</p>
					<button type="submit" class="btn btn-danger next-btn pull-right" @click="finalSubmit">Final Submit</button>
				</div>
				
			</div>
<div class="modal fade" id="uploadPassport" role="dialog">
  <div class="modal-dialog modal-lg">
    <!-- Modal content -->
    <div class="modal-content">
      <div class="modal-header">
        <h4 class="modal-title">Upload Passport</h4>
        <button type="button" class="close" data-bs-dismiss="modal">&times;</button>
      </div>

      <div class="modal-body">
        <!-- Instructions -->
        <div class="row">
          <div class="col-md-12">
            <div class="alert alert-info">
              <b>INSTRUCTIONS</b>
              <hr>
              <p><i class="fa fa-info"></i> Your passport should be in JPEG, JPG or PNG format</p>
              <p><i class="fa fa-info"></i> You are advised to upload an original image with white background</p>
            </div>
          </div>
        </div>

        <!-- Upload Form -->
        <div class="row m-auto">
          <div class="col-md-12 m-auto">
            <div class="card">
              <div class="card-body">
                <div class="card-title">
                  <i class="fa fa-user"></i> Profile Image
                </div>
                <div class="card-text">
									<div v-if="isUploading" class="progress mb-3">
										<div 
											class="progress-bar progress-bar-striped progress-bar-animated bg-success"
											role="progressbar"
											:style="{ width: uploadProgress + '%' }"
											:aria-valuenow="uploadProgress"
											aria-valuemin="0"
											aria-valuemax="100"
										>
											{{ uploadProgress }}%
										</div>
									</div>

                  <form @submit.prevent="uploadPassport" enctype="multipart/form-data" id="uploadPassport">
                    <div class="form-group mb-3">
                      <input 
                        type="file" 
                        name="passport" 
                        id="passport" 
                        class="form-control"
                        @change="previewImage"
                        accept=".jpg, .jpeg, .png"
                      >
                      <span class="error-message text-danger">{{ errorMsg }}</span>
                    </div>
										<!-- Preview -->
									<div class="text-center mt-3 mb-3">
										<img 
											:src="imagePreview" 
											alt="Preview" 
											v-if="imagePreview" 
											class="userImage" 
											style="max-width: 150px; display: block; margin: auto;"
										/>
									</div>
                    <div class="text-center">
                      <button type="submit" class="btn btn-info pull-right btn-sm">Upload</button>
                    </div>
                  </form>
                </div>
              </div>

              
            </div>
          </div>
        </div>
      </div> <!-- /.modal-body -->
    </div>
  </div>
</div>
		
</template>

<script setup>
import WelcomeData from '@/components/views/std_portal/includes/WelcomeData.vue';
import SubjectOptions from '@/components/views/std_portal/includes/SubjectOptions.vue';
import GradeOptions from '@/components/views/std_portal/includes/GradeOptions.vue';
import { defineComponent, onMounted, computed, reactive, ref, watch, toRaw } from 'vue'
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';
import { useVuelidate } from "@vuelidate/core";
import { required, helpers, requiredIf, minLength } from "@vuelidate/validators";
import { statesOfOrigin, countries, getSubject, getGrade, getExamType, getSessionList, getProgramOfStudy } from '@/utility';
import Swal from 'sweetalert2';
import { Modal } from 'bootstrap'; 


defineComponent ({ name: "ProfileUpdate" });
const store = useStore()
const router = useRouter()
const error = computed(() => store.getters['app/error'])
const isLoading = computed(() => store.getters["app/profile_update/isLoading"])
const errors = reactive({});
const admissionFormID = computed(() => store.getters["app/admission_form/selectedFormId"] ? store.getters["app/admission_form/selectedFormId"] : store.getters["app/auth/selectedFormId"])
const userData = computed(() => store.getters['app/auth/self']);
const is_baptist_member = ref('')
const subjects = ref([])
const grades = ref([])
const examTypes = ref([])
const programs = ref([])
const sessionList = getSessionList()
const fetchedStudentData = ref([])
const documents = ref([])
let uploadModal = null
const imagePreview = ref(null)
const stdImage = ref('/images/avatar.png') 
const uploadProgress = ref(0);
const isUploading = ref(false);
const subjectGradeError = ref('')

const countryNames = countries.map(country => country.name);
const statesOfOriginNames = statesOfOrigin.map(state_of_origin => state_of_origin.name)


const catchAndCommitError = (error, errors) =>{
	// Commit the error to the store
			store.commit("app/setError", error.response?.data ? error.response?.data : error || "An error occurred.");

			// Display the stored error
			if (error.response?.data ? error.response?.data : error) {
				Swal.fire({
						title: "Operation Failed",
						text: error.response?.data ? error.response?.data.message : error,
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

const getStudentData = async() => {
  try {
		const response = await store.dispatch("app/dashboard/getStudentData")
		if (response){
			fetchedStudentData.value = response.data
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

const successResponse = (response) =>{
	Swal.fire({
		title: "Success",
		text: response.message,
		icon: "success"
	});
}
/** Bio Data Update */
const bio_data_form = reactive({
	last_name: userData.value.last_name,
	first_name: userData.value.first_name,
	middle_name: userData.value.middle_name,
	phone: userData.value.phone,
	state_of_origin: '',
	country: '',
	postal_address: '',
	home_address: '',
	gender: '',
	date_of_birth: '',
	raw_languages: '',
	languages: [],
	home_town: ''
})

const languagesInput = computed({
  get: () => bio_data_form.raw_languages,
  set: (val) => {
    bio_data_form.raw_languages = val
    bio_data_form.languages = val
      .split(/[\n,]+/) // split by comma or new line
      .map(lang => lang.trim())
      .filter(lang => lang !== '')
  }
})

// Validation rules
const bio_data_form_rules = computed(()=>({
	last_name: { required },
	first_name: { required },
	middle_name: { required },
	phone: { required },
	state_of_origin: { required },
	country: { required },
	home_address: { required },
	gender: { required },
	date_of_birth: { required },
	languages: { required },
	home_town: { required },
}));

// Use Vuelidate
const v$ = useVuelidate(bio_data_form_rules, bio_data_form);

const saveBioData = async() => {
	store.commit("app/setError", null);
	v$.value.$touch(); // Mark fields as touched

	if (v$.value.$invalid){
		const error = new Error("You have error in your data, make neccessary change(s) and submit again.")
		store.commit("app/setError", error);
		return
	} else {
		try {
			const response = await store.dispatch('app/profile_update/saveBioData', {
				admission_id: admissionFormID.value,
				payload: {
					last_name: bio_data_form.last_name,
					first_name: bio_data_form.first_name,
					middle_name: bio_data_form.middle_name,
					phone: bio_data_form.phone,
					state_of_origin: bio_data_form.state_of_origin,
					country: bio_data_form.country,
					home_address: bio_data_form.home_address,
					postal_address: bio_data_form.postal_address,
					gender: bio_data_form.gender,
					date_of_birth: bio_data_form.date_of_birth,
					languages: bio_data_form.languages,
					home_town: bio_data_form.home_town
				}
			})
			if (response){
				successResponse(response)
			}
			
		} catch (error) {
			catchAndCommitError(error, errors)
		}
	}
}

watch(
  () => fetchedStudentData.value?.bio_data,
  (bio) => {
    if (bio) {
      Object.assign(bio_data_form, {
        state_of_origin: bio.state_of_origin || '',
        country: bio.country || '',
        postal_address: bio.postal_address || '',
        home_address: bio.home_address || '',
        gender: bio.gender || '',
        date_of_birth: bio.date_of_birth || '',
        raw_languages: (bio.languages || []).join(', '),
        languages: bio.languages || [],
        home_town: bio.home_town || '',
      })
    }
  },
  { immediate: true, deep: true }
)

watch(() => bio_data_form, (newVal) => {
  if (newVal) {
		bio_data_form.state_of_origin =  newVal.state_of_origin;
  } else {
	bio_data_form.state_of_origin = ''
	}
}, { deep: true, immediate: true });


/** Christian Experience Update */
const christian_exp_form = reactive({
	accept_jesus_date: '',
	who_lead_you_to_christ: '',
	name_and_address_of_present_church: '',
	pastor_or_leader_name: '',
	where_accept_jesus: ''
})


// Validation rules
const christian_exp_rules = computed(()=>({
	accept_jesus_date: { required },
	who_lead_you_to_christ: { required },
	name_and_address_of_present_church: { required },
	pastor_or_leader_name: { required },
	where_accept_jesus: { required }
}));

// Use Vuelidate
const v2$ = useVuelidate(christian_exp_rules, christian_exp_form);

const saveChristianExperience = async() => {
	store.commit("app/setError", null);
	v2$.value.$touch(); // Mark fields as touched

	if (v2$.value.$invalid){
		const error = new Error("You have error in your data, make neccessary change(s) and submit again.")
		store.commit("app/setError", error);
		return
	} else {
		try {
			const response = await store.dispatch('app/profile_update/saveChristianExperience', {
				admission_id: admissionFormID.value,
				payload: {
					accept_jesus_date: christian_exp_form.accept_jesus_date,
					who_lead_you_to_christ: christian_exp_form.who_lead_you_to_christ,
					name_and_address_of_present_church: christian_exp_form.name_and_address_of_present_church,
					pastor_or_leader_name: christian_exp_form.pastor_or_leader_name,
					where_accept_jesus: christian_exp_form.where_accept_jesus
				}
			})
			if (response){
				successResponse(response)
			}
			
		} catch (error) {
			catchAndCommitError(error, errors)
		}
	}
}

watch(
  () => fetchedStudentData.value?.christian_experience,
  (chris_exp) => {
    if (chris_exp) {
      Object.assign(christian_exp_form, {
        accept_jesus_date: chris_exp.accept_jesus_date || '',
				name_and_address_of_present_church: chris_exp.name_and_address_of_present_church || '',
				who_lead_you_to_christ: chris_exp.who_lead_you_to_christ || '',
				pastor_or_leader_name: chris_exp.pastor_or_leader_name || '',
				where_accept_jesus: chris_exp.where_accept_jesus || ''
      })
    }
  },
  { immediate: true, deep: true }
)


const newChildName = ref('')
const newChildDateOfBirth = ref('')

/** Marital Status Update */
const marital_status_form = reactive({
	status: '',
	spouse_name: '',
	spouse_date_of_birth: '',
	marriage_date: '',
	marriage_place: '',
	marriage_cert_no: '',
	come_with_family: '',
	spouse_qualification: '',
	children: [] 
})


// Validation rules
const marital_status_rules = computed(()=>({
	status: { required },
	come_with_family: { required },
}));

const addChild = () =>{
	if (newChildName.value !== "" && newChildDateOfBirth){
		marital_status_form.children.push({"name": newChildName.value, "date_of_birth": newChildDateOfBirth.value})
		newChildName.value = ''
		newChildDateOfBirth.value = ''
	}
}

function removeChild(index) {
  marital_status_form.children.splice(index, 1)
}

// Use Vuelidate
const v3$ = useVuelidate(marital_status_rules, marital_status_form);

const saveMaritalStatus = async() => {
	store.commit("app/setError", null);
	v3$.value.$touch(); // Mark fields as touched

	if (v3$.value.$invalid){
		const error = new Error("You have error in your data, make neccessary change(s) and submit again.")
		store.commit("app/setError", error);
		return
	} else {
		try {
			const response = await store.dispatch('app/profile_update/saveMaritalStatus', {
				admission_id: admissionFormID.value,
				payload: {
					status: marital_status_form.status,
					spouse_name: marital_status_form.spouse_name,
					spouse_date_of_birth: marital_status_form.spouse_date_of_birth,
					marriage_date: marital_status_form.marriage_date,
					marriage_place: marital_status_form.marriage_place,
					marriage_cert_no: marital_status_form.marriage_cert_no,
					come_with_family: marital_status_form.come_with_family,
					spouse_qualification: marital_status_form.spouse_qualification,
					children: marital_status_form.children
				}
			})
			if (response){
				successResponse(response)
			}
			
		} catch (error) {
			catchAndCommitError(error, errors)
		}
	}
}

watch(
  () => fetchedStudentData.value?.marital_status,
  (ms) => {
    if (ms) {
      Object.assign(marital_status_form, {
        status: ms.status || '',
				spouse_name: ms.spouse_name || '',
				spouse_date_of_birth: ms.spouse_date_of_birth || '',
				marriage_date: ms.marriage_date || '',
				marriage_place: ms.marriage_place || '',
				marriage_cert_no: ms.marriage_cert_no || '',
				come_with_family: ms.come_with_family || '',
				spouse_qualification: ms.spouse_qualification || '',
				children: ms.children || []
      })
    }
  },
  { immediate: true, deep: true }
)

/** Post Secondary Update */
 
const newInstitutionName = ref('')
const newYearAttended = ref('')
const newYearOfGraduation = ref('')
const newCertification = ref('')

// Temp state for edit mode
const editingIndex = ref(null)
const editedQualification = reactive({
  institution: '',
  year_attended: '',
  year_of_graduation: '',
  degree_classification: ''
})

const post_sec_edu_qua_form = reactive({
	payload: []
})


const addEducationQua = () => {
  if (
    newInstitutionName.value.trim() &&
    newYearAttended.value.trim() &&
    newYearOfGraduation.value.trim() &&
    newCertification.value.trim()
  ) {
    post_sec_edu_qua_form.payload.push({
      institution: newInstitutionName.value.trim(),
      year_attended: newYearAttended.value.trim(),
      year_of_graduation: newYearOfGraduation.value.trim(),
      degree_classification: newCertification.value.trim()
    })

    // Clear fields
    newInstitutionName.value = ''
    newYearAttended.value = ''
    newYearOfGraduation.value = ''
    newCertification.value = ''
  }
}

const removeEducationQua = (index) => {
  post_sec_edu_qua_form.payload.splice(index, 1)
}

const startEdit = (index) => {
  editingIndex.value = index
  const current = post_sec_edu_qua_form.payload[index]
  editedQualification.institution = current.institution
  editedQualification.year_attended = current.year_attended
  editedQualification.year_of_graduation = current.year_of_graduation
  editedQualification.degree_classification = current.degree_classification
}

const cancelEdit = () => {
  editingIndex.value = null
}

const confirmEdit = (index) => {
  post_sec_edu_qua_form.payload[index] = {
    institution: editedQualification.institution,
    year_attended: editedQualification.year_attended,
    year_of_graduation: editedQualification.year_of_graduation,
    degree_classification: editedQualification.degree_classification
  }
  editingIndex.value = null
}

// Use Vuelidate
const v4$ = useVuelidate(marital_status_rules, marital_status_form);

const savePostSecondaryEduQua = async() => {
	store.commit("app/setError", null);
	v4$.value.$touch(); // Mark fields as touched


	if (v4$.value.$invalid){
		const error = new Error("You have error in your data, make neccessary change(s) and submit again.")
		store.commit("app/setError", error);
		return
	} else {
		try {

			const response = await store.dispatch('app/profile_update/savePostEducationQualification', {
				admission_id: admissionFormID.value,
				payload: {
					payload: post_sec_edu_qua_form.payload
				}
			})
			if (response){
				successResponse(response)
			}
			
		} catch (error) {
			catchAndCommitError(error, errors)
		}
	}
}

watch(
  () => fetchedStudentData.value?.post_secondary_education,
  (pse) => {
    if (pse) {
      post_sec_edu_qua_form.payload = pse
    }
  },
  { immediate: true, deep: true }
)

/** Ministerial Training Update */
const ministerial_training_form = reactive({
	vocational_goal: '',
	ministerial_training_before: '',
	program_of_study: '',
	training_institution_name: '',
	training_year_from: '',
	training_year_to: '',
	date_licensed_to_preach: '',
	date_of_ordination: '',
	other_vocational_goal: '',
})

const vocationalGoalRequired = helpers.withMessage(
  'Enter at least one vocational goal',
  () =>
    !!ministerial_training_form.vocational_goal?.trim() ||
    !!ministerial_training_form.other_vocational_goal?.trim()
)

// Validation rules
const ministerial_training_rules = computed(() => {
  const isYes = ministerial_training_form.ministerial_training_before === "Yes"

  return {
    ministerial_training_before: { required },
    program_of_study: { required },
		vocational_goal: { vocationalGoalRequired },
    ...(isYes && {
			vocational_goal: { vocationalGoalRequired },
			ministerial_training_before: { required },
      training_institution_name: { required },
      training_year_from: { required },
      training_year_to: { required },
      date_licensed_to_preach: { required },
      date_of_ordination: { required },
			program_of_study: { required }
    })
  }
})


// Use Vuelidate
const v5$ = useVuelidate(ministerial_training_rules, ministerial_training_form);

const saveMinisterialTraining = async() => {
	store.commit("app/setError", null);
	v5$.value.$touch(); // Mark fields as touched

	if (v5$.value.$invalid){
		const error = new Error("You have error in your data, make neccessary change(s) and submit again.")
		store.commit("app/setError", error);
		return
	} else {
		try {
			const response = await store.dispatch('app/profile_update/saveMinisterialTraining', {
				admission_id: admissionFormID.value,
				payload: {
					vocational_goal: ministerial_training_form.vocational_goal,
					ministerial_training_before: ministerial_training_form.ministerial_training_before,
					program_of_study: ministerial_training_form.program_of_study,
					training_institution_name: ministerial_training_form.training_institution_name,
					training_year_from: ministerial_training_form.training_year_from,
					training_year_to: ministerial_training_form.training_year_to,
					date_licensed_to_preach: ministerial_training_form.date_licensed_to_preach,
					date_of_ordination: ministerial_training_form.date_of_ordination,
					other_vocational_goal:ministerial_training_form.other_vocational_goal
				}
			})
			if (response){
				successResponse(response)
			}
			
		} catch (error) {
			catchAndCommitError(error, errors)
		}
	}
}

watch(
  () => fetchedStudentData.value?.program_and_ministerial_interest,
  (pmi) => {
    if (pmi) {
      Object.assign(ministerial_training_form, {
				vocational_goal: pmi.vocational_goal || '',
				program_of_study: pmi.program_of_study || '',
				ministerial_training_before: pmi.ministerial_training_before || '',
				training_institution_name: pmi.training_institution_name || '',
				training_year_from: pmi.training_year_from || '',
				training_year_to: pmi.training_year_to || '',
				date_licensed_to_preach: pmi.date_licensed_to_preach || '',
				date_of_ordination: pmi.date_of_ordination || '',
				other_vocational_goal: pmi.other_vocational_goal || ''
			})
    }
  },
  { immediate: true, deep: true }
)

/** For Baptist Update */
const for_baptist_form = reactive({
	cooperate_with_convention: ''
})

// Validation rules
const for_baptist_rules = computed(()=>({
	cooperate_with_convention: { required },
}));

// Use Vuelidate
const v6$ = useVuelidate(for_baptist_rules, for_baptist_form);

const saveForBaptist = async() => {
	store.commit("app/setError", null);
	v6$.value.$touch(); // Mark fields as touched

	if (v6$.value.$invalid){
		const error = new Error("You have error in your data, make neccessary change(s) and submit again.")
		store.commit("app/setError", error);
		return
	} else {
		try {
			const response = await store.dispatch('app/profile_update/saveForBaptist', {
				admission_id: admissionFormID.value,
				payload: {
					cooperate_with_convention: for_baptist_form.cooperate_with_convention
				}
			})
			if (response){
				successResponse(response)
			}
			
		} catch (error) {
			catchAndCommitError(error, errors)
		}
	}
}

watch(
  () => fetchedStudentData.value?.baptist_non_baptists,
  (bnb) => {
    if (bnb) {
      Object.assign(for_baptist_form, {
				cooperate_with_convention: bnb.cooperate_with_convention || '',
			})
			is_baptist_member.value = bnb.cooperate_with_convention == 'Yes' ? 'Yes' : 'No'
    }
  },
  { immediate: true, deep: true }
)

/** For Non Baptist Update */
const for_non_baptist_form = reactive({
	church_and_denomination: '',
	name_and_address_of_bishop: '',
	sponsor_by_church: ''
})

// Validation rules
const for_non_baptist_rules = computed(()=>({
	church_and_denomination: { required },
	name_and_address_of_bishop: { required },
	sponsor_by_church: { required }
}));

// Use Vuelidate
const v7$ = useVuelidate(for_non_baptist_rules, for_non_baptist_form);

const saveForNonBaptist = async() => {
	store.commit("app/setError", null);
	v7$.value.$touch(); // Mark fields as touched

	if (v7$.value.$invalid){
		const error = new Error("You have error in your data, make neccessary change(s) and submit again.")
		store.commit("app/setError", error);
		return
	} else {
		try {
			const response = await store.dispatch('app/profile_update/saveForNonBaptist', {
				admission_id: admissionFormID.value,
				payload: {
					church_and_denomination: for_non_baptist_form.church_and_denomination,
					name_and_address_of_bishop: for_non_baptist_form.name_and_address_of_bishop,
					sponsor_by_church: for_non_baptist_form.sponsor_by_church
				}
			})
			if (response){
				successResponse(response)
			}
			
		} catch (error) {
			catchAndCommitError(error, errors)
		}
	}
}

watch(
  () => fetchedStudentData.value?.baptist_non_baptists,
  (bnb) => {
    if (bnb) {
      Object.assign(for_non_baptist_form, {
				name_and_address_of_bishop: bnb.name_and_address_of_bishop || '',
				church_and_denomination: bnb.church_and_denomination || '',
				sponsor_by_church: bnb.sponsor_by_church
			})
    }
  },
  { immediate: true, deep: true }
)

/** Financial Support Update */
const financial_support_form = reactive({
	financial_support: '',
	financial_resources: '',
	no_financial_support: ''
})


const financial_support_rules = computed(() => ({
  financial_support: { required },

  financial_resources: {
    required: requiredIf(() => financial_support_form.financial_support === 'Yes')
  },

  no_financial_support: {
    required: requiredIf(() => financial_support_form.financial_support === 'No')
  }
}))


// Use Vuelidate
const v8$ = useVuelidate(financial_support_rules, financial_support_form);

const saveFinancialSupport = async() => {
	store.commit("app/setError", null);
	v8$.value.$touch(); // Mark fields as touched

	if (v8$.value.$invalid){
		const error = new Error("You have error in your data, make neccessary change(s) and submit again.")
		store.commit("app/setError", error);
		return
	} else {
		let payload = {
			financial_support: financial_support_form.financial_support
		}

		if (financial_support_form.financial_support === 'Yes') {
      payload.financial_resources = financial_support_form.financial_resources
    } else if (financial_support_form.financial_support === 'No') {
      payload.no_financial_support = financial_support_form.no_financial_support
    }

		try {
			const response = await store.dispatch('app/profile_update/saveFinancialSupport', {
				admission_id: admissionFormID.value,
				payload: payload
				
			})
			if (response){
				successResponse(response)
			}
			
		} catch (error) {
			catchAndCommitError(error, errors)
		}
	}
}

watch(
  () => fetchedStudentData.value?.other_data,
  (od) => {
    if (od) {
      Object.assign(financial_support_form, {
				financial_support: od.financial_support || '',
				financial_resources: od.financial_resources || '',
				no_financial_support: od.no_financial_support || ''
			})
			
    }
  },
  { immediate: true, deep: true }
)

/** Entrance Exam Center Update */
const entrance_exam_center_form = reactive({
	entrance_exam_centre: ''
})

// Validation rules
const entrance_exam_centre_rules = computed(()=>({
	entrance_exam_centre: { required },
}));

// Use Vuelidate
const v9$ = useVuelidate(entrance_exam_centre_rules, entrance_exam_center_form);

const saveEntranceExamCenter = async() => {
	store.commit("app/setError", null);
	v9$.value.$touch(); // Mark fields as touched

	if (v9$.value.$invalid){
		const error = new Error("You have error in your data, make neccessary change(s) and submit again.")
		store.commit("app/setError", error);
		return
	} else {
		try {
			const response = await store.dispatch('app/profile_update/saveEntranceExamCenter', {
				admission_id: admissionFormID.value,
				payload: {
					entrance_exam_centre: entrance_exam_center_form.entrance_exam_centre
				}
			})
			if (response){
				successResponse(response)
			}
			
		} catch (error) {
			catchAndCommitError(error, errors)
		}
	}
}

watch(
  () => fetchedStudentData.value?.other_data,
  (entrance_exam) => {
    if (entrance_exam) {
      Object.assign(entrance_exam_center_form, {
				entrance_exam_centre: entrance_exam.entrance_exam_centre || ''
			})
			
    }
  },
  { immediate: true, deep: true }
)

/** Applicant Pledge Update */
const applicant_pledge_form = reactive({
	regulation: null,
	certify: null
})

// Custom validator: must equal 1
const mustBeOne = helpers.withMessage('This field is required', value => value === 1)

// Validation rules
const rules = {
  regulation: { mustBeOne },
  certify: { mustBeOne }
}

// Use Vuelidate
const v10$ = useVuelidate(rules, applicant_pledge_form);

const saveApplicantPledge = async () => {
	store.commit("app/setError", null);
	v10$.value.$touch(); // Mark fields as touched

	if (v10$.value.$invalid){
		const error = new Error("You have error in your data, make neccessary change(s) and submit again.")
		store.commit("app/setError", error);
		return
	} else {
		try {
			const response = await store.dispatch('app/profile_update/saveApplicantPledge', {
				admission_id: admissionFormID.value,
				payload: {
					regulation: applicant_pledge_form.regulation,
					certify: applicant_pledge_form.certify
				}
			})
			if (response){
				successResponse(response)
			}
			
		} catch (error) {
			catchAndCommitError(error, errors)
		}
	}
}

watch(
  () => fetchedStudentData.value?.other_data,
  (od) => {
    if (od) {
      Object.assign(applicant_pledge_form, {
				certify: od.certify || 0,
				regulation: od.regulation || 0
			})
			
    }
  },
  { immediate: true, deep: true }
)

/** Upload Passport */
const upload_passport_form = reactive({
	passport: null
})

const previewImage = (event) => {
  const file = event.target.files[0];

  if (!file) {
    imagePreview.value = null;
    return;
  }

  const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
  const minSize = 50 * 1024;     // 50 KB
  const maxSize = 200 * 1024;    // 200 KB

  if (!validTypes.includes(file.type)) {
    errorMsg.value = 'Only JPEG, JPG, or PNG files are allowed.';
    upload_passport_form.passport = null;
    imagePreview.value = null;
    previewUrl.value = null;
    return;
  }

  if (file.size < minSize) {
    errorMsg.value = 'Image must be at least 50KB in size.';
    upload_passport_form.passport = null;
    imagePreview.value = null;
    return;
  }

  if (file.size > maxSize) {
    errorMsg.value = 'Image must not exceed 200KB in size.';
    upload_passport_form.passport = null;
    imagePreview.value = null;
    return;
  }

  errorMsg.value = '';
  upload_passport_form.passport = file;
  imagePreview.value = URL.createObjectURL(file);
};




const uploadPassport = async() => {
	store.commit("app/setError", null);

	const formData = new FormData();

	// Convert Vue reactive object into plain JS object
	const rawForm = toRaw(upload_passport_form);
	// Append image correctly (unwrap from Vue ref)
	if (rawForm.passport instanceof File) {
		formData.append("passport", rawForm.passport); 
	}

	isUploading.value = true;
  uploadProgress.value = 0;

	try {
			const response = await store.dispatch('app/profile_update/uploadPassport', {
				admission_id: admissionFormID.value,
				formData,
				onUploadProgress: (event) => {
					uploadProgress.value = Math.round((event.loaded * 100) / event.total);
				}
			})
			if (response && response.data){
				successResponse(response)
				// Reset form
				// stdImage.value = response.data.url
				upload_passport_form.passport = null
				imagePreview.value = null
				closeUploadModal()
			}
			
		} catch (error) {
			catchAndCommitError(error, errors)
		} finally {
    isUploading.value = false;
  }
}


/** Upload Document Update */
const documentPreview = ref(null)
const errorMsg = ref('')

const upload_document_form = reactive({
	doc_type: '',
	document: null
})

const previewDocument = (event) => {
  const file = event.target.files[0]
  upload_document_form.document = file
	errorMsg.value = null

  if (!file) {
    documentPreview.value = null
    return
  }

	const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'application/pdf'];
  const minSize = 50 * 1024;     // 50 KB
  const maxSize = 500 * 1024;    // 200 KB


  if (!validTypes.includes(file.type)) {
    errorMsg.value = 'Only JPEG, JPG, PNG or PDF files are allowed.'
    documentPreview.value = null
    return
  }

	if (file.size < minSize) {
    errorMsg.value = 'File must be at least 50KB in size.';
    upload_document_form.document = null;
    documentPreview.value = null;
    return;
  }

  if (file.size > maxSize) {
    errorMsg.value = 'File must not exceed 500KB in size.';
   	upload_document_form.document = null;
    documentPreview.value = null;
    return;
  }

  const reader = new FileReader()
  reader.onload = () => {
    documentPreview.value = file.type === 'application/pdf'
      ? 'PDF File Selected'
      : 'Image File Selected'
  }

  if (file.type === 'application/pdf') {
    reader.readAsDataURL(file) // Just to trigger preview
  } else {
    reader.readAsDataURL(file)
  }
}

const uploadedDocuments = ref([])

const uploadDocument = async () => {
	store.commit("app/setError", null);

	const type = upload_document_form.doc_type
  if (!type || uploadedDocuments.value.find(d => d.type === type)) {
    errorMsg.value = 'This document type is already uploaded or not selected.'
    return
  }

  if (!upload_document_form.document) {
    errorMsg.value = 'Please choose a document.'
    return
  }

  const formData = new FormData()

	// Convert Vue reactive object into plain JS object
	const rawForm = toRaw(upload_document_form);

  formData.append('doc_type', rawForm.doc_type)
	if (rawForm.document instanceof File){
		formData.append('document', rawForm.document)
	}


		try {
			const response = await store.dispatch('app/profile_update/uploadDocument', {
				admission_id: admissionFormID.value,
				formData
			})
			if (response && response.data){
				successResponse(response)

				uploadedDocuments.value.push({
					doc_type: response.data.doc_type,
					url: response.data.url
				})

				// Reset form
				upload_document_form.doc_type = ''
				upload_document_form.document = null
				documentPreview.value = null
			}
			
		} catch (error) {
			catchAndCommitError(error, errors)
		}
}

watch(
  () => documents.value,
  (doc) => {
    if (doc) {
			uploadedDocuments.value = doc || []
    }
  },
  { immediate: true, deep: true }
)

const finalSubmit = async () =>{
	store.commit("app/setError", null);

	try {
		const response = await store.dispatch('app/profile_update/finalSubmit', {
			admission_id: admissionFormID.value,
		})
		if (response){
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
		
	} catch (error) {
		catchAndCommitError(error, errors)
	}
	
}

/** Educational qualification Update */

const newSubject = ref('')
const newGrade = ref('')

const examForm = reactive({
  sittings: 1,
  first_sitting: {
    examNo: '',
    examCenter: '',
    examYear: '',
    examTypeId: '',
    results: []
  },
  second_sitting: {
    examNo: '',
    examCenter: '',
    examYear: '',
    examTypeId: '',
    results: []
  }
});

const getSubjectName = (id) => {
  const found = subjects.value.find(s => s.id == id)
  return found ? found.name : 'Unknown Subject'
}

const getGradeName = (id) => {
  const found = grades.value.find(g => g.id == id)
  return found ? found.name : 'Unknown Grade'
}


const addResultFirstSitting = () => {
	subjectGradeError.value = ''

  if (!newSubject.value || !newGrade.value) {
    subjectGradeError.value = 'Please select both Subject and Grade before adding.'
    return
  }

  //Prevent duplicate subject
  const exists = examForm.first_sitting.results.some(r => r.subject_id === newSubject.value)
  if (exists) {
    subjectGradeError.value = 'This subject has already been added.'
    return
  }

  if (newSubject.value && newGrade.value) {
    examForm.first_sitting.results.push({
      subject_id: newSubject.value,
      grade_id: newGrade.value
    });
    newSubject.value = '';
    newGrade.value = '';
  }
};

const removeResultFirstSitting = (index) => {
  examForm.first_sitting.results.splice(index, 1);
};

const addResultSecondSitting = () => {
	subjectGradeError.value = ''

  if (!newSubject.value || !newGrade.value) {
    subjectGradeError.value = 'Please select both Subject and Grade before adding.'
    return
  }

  //Prevent duplicate subject
  const exists = examForm.second_sitting.results.some(r => r.subject_id === newSubject.value)
  if (exists) {
    subjectGradeError.value = 'This subject has already been added.'
    return
  }

  if (newSubject.value && newGrade.value) {
    examForm.second_sitting.results.push({
      subject_id: newSubject.value,
      grade_id: newGrade.value
    });
    newSubject.value = '';
    newGrade.value = '';
  }
};

const removeResultSecondSitting = (index) => {
  examForm.second_sitting.results.splice(index, 1);
};

const prepareExamPayload = () => {
  const payload = {
    first_sitting: {
      ...examForm.first_sitting,
      results: examForm.first_sitting.results
    }
  }

  if (examForm.sittings === '2' || examForm.sittings === 2) {
    payload.second_sitting = {
      ...examForm.second_sitting,
      results: examForm.second_sitting.results
    }
  }

  return payload;
};

watch(
  () => fetchedStudentData.value?.education_qualification,
  (education) => {
    if (education) {
      examForm.first_sitting.examNo = education.first_sitting?.examNo || ''
      examForm.first_sitting.examCenter = education.first_sitting?.examCenter || ''
      examForm.first_sitting.examYear = education.first_sitting?.examYear || ''
      examForm.first_sitting.examTypeId = education.first_sitting?.examTypeId || ''
      examForm.first_sitting.results = education.first_sitting?.results || []

      examForm.second_sitting.examNo = education.second_sitting?.examNo || ''
      examForm.second_sitting.examCenter = education.second_sitting?.examCenter || ''
      examForm.second_sitting.examYear = education.second_sitting?.examYear || ''
      examForm.second_sitting.examTypeId = education.second_sitting?.examTypeId || ''
      examForm.second_sitting.results = education.second_sitting?.results || []

      examForm.sittings = education.second_sitting?.examTypeId ? '2' : '1'
    }
  },
  { immediate: true, deep: true }
)



const examFormRules = computed(() => ({
  first_sitting: {
    examNo: { required },
    examCenter: { required },
    examYear: { required },
    examTypeId: { required },
    results: {
      required,
      minLength: minLength(1)
    }
  },
  second_sitting: {
    examNo: examForm.sittings === 2 ? { required } : {},
    examCenter: examForm.sittings === 2 ? { required } : {},
    examYear: examForm.sittings === 2 ? { required } : {},
    examTypeId: examForm.sittings === 2 ? { required } : {},
    results: examForm.sittings === 2
      ? {
          required,
          minLength: minLength(1)
        }
      : {}
  }
}));


// Use Vuelidate
const v11$ = useVuelidate(examFormRules, examForm);

const saveEducationQualification = async () => {
	store.commit("app/setError", null);
	v11$.value.$touch(); // Mark fields as touched

	if (v11$.value.$invalid){
		const error = new Error("You have error in your data, make neccessary change(s) and submit again.")
		store.commit("app/setError", error);
		return
	} else {
		const payload = prepareExamPayload()

		try {
			const response = await store.dispatch('app/profile_update/saveEducationQualification', {
				admission_id: admissionFormID.value,
				payload: payload
			})
			if (response){
				successResponse(response)
			}
			
		} catch (error) {
			catchAndCommitError(error, errors)
		}
	}
}

const openUploadModal = () => {
  if (uploadModal) {
		imagePreview.value = null
    uploadModal.show()
  }
}

const closeUploadModal = () => {
  if (uploadModal) {
		imagePreview.value = null
    uploadModal.hide()
  }
}

onMounted(()=>{
	getSubject(store, subjects)
	getGrade(store, grades)
	getExamType(store, examTypes)
	getProgramOfStudy(store, programs, admissionFormID.value)
	getStudentData()
	getDocumentData()

	const modalEl = document.getElementById('uploadPassport')
  if (modalEl) {
    uploadModal = new Modal(modalEl)
  }
})
</script>

