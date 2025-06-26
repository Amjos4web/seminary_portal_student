import {setIsLoading, setError, auth } from "../constants";
import axios, { ADMISSION_FORM_URL } from "../api";
import {commitError, stopLoadingAndResolve } from "./app"
import { useCookies } from "vue3-cookies";
import { errorResponse } from "@/utility";
const { cookies } = useCookies();


const getDefaultState= () => ({
    isLoading: false,
    error: null,
    isLoggedIn: false,
    selectedFormId: null,
    admissionData: null,
    registrationEmail: null,
    emailExistMessage: null,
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
        isLoggedIn:(state)=>!!state.self,
        selectedFormId:(state)=>state.selectedFormId,
        registrationEmail:(state)=>state.registrationEmail,
        emailExistMessage:(state)=>state.emailExistMessage,
        admissionData:(state) => state.admissionData,
    },
    mutations:{
        [setIsLoading]:(state, loadingState)=>(state.isLoading = loadingState),
        [setError]:(state, error)=>(state.error = error),
        setSelectedFormId:(state, id)=>(state.selectedFormId=id),
        setRegistrationEmail:(state, email)=>(state.registrationEmail=email),
        setEmailExistMessage:(state, message)=>(state.emailExistMessage=message),
    },

    actions:{
        getAdmissionForm( {commit }){
            commit(setIsLoading, true);
            return axios.get(ADMISSION_FORM_URL.get_admission_form)            
            .then((resp)=>{
                const { success, data } = resp.data;
                if (success){
                    return { data }
                }
            })
            .catch((e)=>{
                commitError(commit, e);
                throw new Error(e);
            })
            //notify UI that request is done
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

        checkAccountAdmission( {commit}, payload  ){
            commit(setIsLoading, true)
            return axios.post(ADMISSION_FORM_URL.check_account_admission, payload)            
            .then((resp)=>{
                const { success, data, message } = resp.data;
                if (success){
                    commit("setRegistrationEmail", payload.email)
                    commit("setEmailExistMessage", message)
                    return { data, message }
                }
            })
            .catch((e)=>{
                commitError(commit, e.response?.data || e.message);
				throw e;
            })
            //notify UI that request is done
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

        savePreRegistration( {commit}, payload  ){
            commit(setIsLoading, true)

            return axios.post(ADMISSION_FORM_URL.save_pre_registration, payload)            
            .then((resp)=>{
                console.log(resp.data)
                const { success, data:{student, authorization, admission }, message } = resp.data;
                if (success){
					cookies.set("token", authorization.token);
                    commit("app/auth/setSelf", student, { root: true });
                    if (admission){
						commit("app/auth/setAdmissionData", admission, { root: true })
					}
                    return { message, student }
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

        verifyEmail( {commit}, payload  ){
            commit(setIsLoading, true)
            return axios.post(ADMISSION_FORM_URL.verify_email, payload)            
            .then((resp)=>{
                const { success, message } = resp.data;
                if (success){
                    return { message }
                }

                commitError(commit, { message, data: resp.data });
				throw new Error(message);
            })
            .catch((e)=>{
                errorResponse(commit, e)
            })
            //notify UI that request is done
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

        generateEmailVerifyOTP( {commit} ){
            commit(setIsLoading, true)
            return axios.get(ADMISSION_FORM_URL.generate_email_verify_otp)            
            .then((resp)=>{
                const { success, message } = resp.data;
                if (success){
                    return { message }
                }

                commitError(commit, { message, data: resp.data });
				throw new Error(message);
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