import {setIsLoading, setError } from "../constants";
import axios, { PROFILE_DATA_UPDATE_URL, O_LEVEL_SUBJECT_URL, O_LEVEL_GRADE_URL, EXAM_TYPE_URL, ADMISSION_DEPARTMENT_URL } from "../api";
import { stopLoadingAndResolve, commitError } from "./app"
import { errorResponse  } from "@/utility";

const getDefaultState = () =>({
    isLoading: false,
    error: null
})

export default {
    namespaced:true,
    state:{
        ...getDefaultState(),
        __initialState: getDefaultState()
    },
    getters:{
        isLoading:(state)=>state.isLoading,
        error:(state)=>state.error,
    },
    mutations:{
        [setIsLoading]:(state, loadingState)=>(state.isLoading = loadingState),
        [setError]:(state, error)=>(state.error = error),
    },

    actions:{
        saveBioData( {commit}, {admission_id, payload }  ){
            commit(setIsLoading, true)

            return axios.put(`${PROFILE_DATA_UPDATE_URL.update_bio_data}/${admission_id}/add-bio-data`, payload)            
            .then((resp)=>{
                const {success, message} = resp.data;
                if (success){
                    return { message }
                }
            })
            .catch((e)=>{
                errorResponse(commit, e)
            })
            //notify UI that request is done
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

        saveChristianExperience( {commit}, {admission_id, payload }  ){
            commit(setIsLoading, true)

            return axios.put(`${PROFILE_DATA_UPDATE_URL.update_christian_experience}/${admission_id}/add-christian-experience`, payload)            
            .then((resp)=>{
                const {success, message} = resp.data;
                if (success){
                    return { message }
                }
            })
            .catch((e)=>{
                errorResponse(commit, e)
            })
            //notify UI that request is done
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

        saveMaritalStatus( {commit}, {admission_id, payload }  ){
            commit(setIsLoading, true)

            return axios.put(`${PROFILE_DATA_UPDATE_URL.update_marital_status}/${admission_id}/marital-status`, payload)            
            .then((resp)=>{
                const {success, message} = resp.data;
                if (success){
                    return { message }
                }
            })
            .catch((e)=>{
                errorResponse(commit, e)
            })
            //notify UI that request is done
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

        savePostEducationQualification( {commit}, {admission_id, payload }  ){
            commit(setIsLoading, true)

            return axios.put(`${PROFILE_DATA_UPDATE_URL.update_post_secondary_qualification}/${admission_id}/post-education-qualification`, payload)            
            .then((resp)=>{
                const {success, message} = resp.data;
                if (success){
                    return { message }
                }
            })
            .catch((e)=>{
                errorResponse(commit, e)
            })
            //notify UI that request is done
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

         saveMinisterialTraining( {commit}, {admission_id, payload }  ){
            commit(setIsLoading, true)

            return axios.put(`${PROFILE_DATA_UPDATE_URL.update_ministerial_training}/${admission_id}/ministerial-training`, payload)            
            .then((resp)=>{
                const {success, message} = resp.data;
                if (success){
                    return { message }
                }
            })
            .catch((e)=>{
                errorResponse(commit, e)
            })
            //notify UI that request is done
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

        saveForBaptist( {commit}, {admission_id, payload }  ){
            commit(setIsLoading, true)

            return axios.put(`${PROFILE_DATA_UPDATE_URL.update_for_baptist}/${admission_id}/which/for-baptist`, payload)            
            .then((resp)=>{
                const {success, message} = resp.data;
                if (success){
                    return { message }
                }
            })
            .catch((e)=>{
                errorResponse(commit, e)
            })
            //notify UI that request is done
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

        saveForNonBaptist( {commit}, {admission_id, payload }  ){
            commit(setIsLoading, true)

            return axios.put(`${PROFILE_DATA_UPDATE_URL.update_for_non_baptist}/${admission_id}/which/for-non-baptist`, payload)            
            .then((resp)=>{
                const {success, message} = resp.data;
                if (success){
                    return { message }
                }
            })
            .catch((e)=>{
                errorResponse(commit, e)
            })
            //notify UI that request is done
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

        saveFinancialSupport( {commit}, {admission_id, payload }  ){
            commit(setIsLoading, true)

            return axios.put(`${PROFILE_DATA_UPDATE_URL.update_financial_support}/${admission_id}/financial-support`, payload)            
            .then((resp)=>{
                const {success, message} = resp.data;
                if (success){
                    return { message }
                }
            })
            .catch((e)=>{
                errorResponse(commit, e)
            })
            //notify UI that request is done
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

         saveEntranceExamCenter( {commit}, {admission_id, payload }  ){
            commit(setIsLoading, true)

            return axios.put(`${PROFILE_DATA_UPDATE_URL.update_entrance_exam_center}/${admission_id}/entrance-exam-center`, payload)            
            .then((resp)=>{
                const {success, message} = resp.data;
                if (success){
                    return { message }
                }
            })
            .catch((e)=>{
                errorResponse(commit, e)
            })
            //notify UI that request is done
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

         saveApplicantPledge( {commit}, {admission_id, payload }  ){
            commit(setIsLoading, true)

            return axios.put(`${PROFILE_DATA_UPDATE_URL.update_pledge_by_applicant}/${admission_id}/pledge-by-applicant`, payload)            
            .then((resp)=>{
                const {success, message} = resp.data;
                if (success){
                    return { message }
                }
            })
            .catch((e)=>{
                errorResponse(commit, e)
            })
            //notify UI that request is done
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

        saveEducationQualification( {commit}, {admission_id, payload }  ){
            commit(setIsLoading, true)
            return axios.put(`${PROFILE_DATA_UPDATE_URL.update_education_qualification}/${admission_id}/education-qualification`, payload)            
            .then((resp)=>{
                const {success, message} = resp.data;
                if (success){
                    return { message }
                }
            })
            .catch((e)=>{
                errorResponse(commit, e)
            })
            //notify UI that request is done
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

       

        uploadDocument( {commit}, {admission_id, formData }  ){
            
            commit(setIsLoading, true)
            return axios.post(
                `${PROFILE_DATA_UPDATE_URL.upload_document}/${admission_id}/document-upload/others`,
                formData,
                
            )           
            .then((resp)=>{
                const {success, message, data} = resp.data;
                if (success){
                    return { message, data }
                }
            })
            .catch((e)=>{
                errorResponse(commit, e)
            })
            //notify UI that request is done
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

        uploadPassport( { commit, rootGetters}, {admission_id, formData, onUploadProgress }  ){
            
            commit(setIsLoading, true)
            return axios.post(
                `${PROFILE_DATA_UPDATE_URL.upload_passport}/${admission_id}/document-upload/passport`,
                formData,
                {
                    onUploadProgress
                }
                
            )           
            .then((resp)=>{
                const {success, message, data} = resp.data;
                if (success){
                    // ✅ Merge new passport into existing self data
                    const currentSelf = rootGetters["app/auth/self"];
                    const updatedSelf = { ...currentSelf, passport: data.url };
                    commit("app/auth/setSelf", updatedSelf, { root: true });
                    return { message, data }
                }
            })
            .catch((e)=>{
                errorResponse(commit, e)
            })
            //notify UI that request is done
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

        getSubject({ commit } ) {
            // Notify UI we are loading
            commit(setIsLoading, true);

            return axios.get(O_LEVEL_SUBJECT_URL.get)
            .then(resp => {
                const { success, data } = resp.data;
                if (success) {
                    return { data };
                }
            })
            .catch(e => {
                errorResponse(commit, e)
            })
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

        getGrade({ commit } ) {
            // Notify UI we are loading
            commit(setIsLoading, true);

            return axios.get(O_LEVEL_GRADE_URL.get)
            .then(resp => {
                const { success, data } = resp.data;
                if (success) {
                   
                    return { data };
                }
            })
            .catch(e => {
                errorResponse(commit, e)
            })
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

        getExamType({ commit } ) {
            // Notify UI we are loading
            commit(setIsLoading, true);

            return axios.get(EXAM_TYPE_URL.get)
            .then(resp => {
                const { success, data } = resp.data;
                if (success) {
                   
                    return { data };
                }
            })
            .catch(e => {
                errorResponse(commit, e)
            })
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },


        getProgramOfStudy({ commit }, admission_id  ) {
            // Notify UI we are loading
            commit(setIsLoading, true);

            return axios.get(`${ADMISSION_DEPARTMENT_URL.get}/${admission_id}/departments`)
            .then(resp => {
                const { success, data } = resp.data;
                if (success) {
                    
                    return { data };
                }
            })
            .catch(e => {
                errorResponse(commit, e)
            })
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

        

        finalSubmit( {commit}, { admission_id }  ){
            commit(setIsLoading, true)

            return axios.put(`${PROFILE_DATA_UPDATE_URL.final_submit}/${admission_id}/final-submission`)            
            .then((resp)=>{
                const {success, message} = resp.data;
                if (success){
                    commit("app/auth/setAdmissionData", false, { root: true });
                    return { message }
                }
            })
            .catch((e)=>{
                errorResponse(commit, e)
            })
            //notify UI that request is done
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },
    }
}