import {setIsLoading, setError, auth } from "../constants";
import axios, {AUTH_URL} from "../api";
import {commitError, stopLoadingAndResolve } from "./app"
import { useCookies } from "vue3-cookies";
import { errorResponse } from "@/utility";
const { cookies } = useCookies();

const getDefaultState = () => ({
  self: null,
  resetPasswordEmail: null,
  selectedFormId: null,
  admissionData: null,
  isLoading: false, 
  error: null,
	isLoggedIn: false
});

export default {
    namespaced:true,
    state:{
			...getDefaultState(),
    	__initialState: getDefaultState()
    },
    getters:{
			isLoading:(state)=>state.isLoading,
			error:(state)=>state.error,
			self:(state)=>state.self,
			selectedFormId:(state)=>state.selectedFormId,
			admissionData:(state)=>state.admissionData,
			isLoggedIn:(state)=>!!state.self,
			resetPasswordEmail:(state)=>state.resetPasswordEmail,
    },
    mutations:{
			[auth.setSelf]:(state, self)=>(state.self = self),
			[setIsLoading]:(state, loadingState)=>(state.isLoading = loadingState),
			[setError]:(state, error)=>(state.error = error),
			setSelectedFormId:(state, id)=>(state.selectedFormId=id),
			setAdmissionData:(state, admission)=>(state.admissionData=admission),
			resetPasswordEmail:(state, resetPasswordEmail)=>(state.resetPasswordEmail=resetPasswordEmail),	
		},
    
    actions:{
        login({ commit }, credentials){
			commit(setIsLoading, true)

            return axios.post(AUTH_URL.login, credentials)            
            .then((resp)=>{
                const { success, data:{user, authorization, admission }, message } = resp.data;
                if (success){
					commit("setSelf", user);
					commit("setSelectedFormId", admission.admission_id)
					if (admission){
						commit("setAdmissionData", admission)
					}
					cookies.set("token", authorization.token);
                  return { message, user, admission }
                }

				// If `success` is false, commit an error
				commitError(commit, { message, data: response.data });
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
		logout({ commit }){
			return axios.get(AUTH_URL.logout)
			.then(response=>{
				const {success, message} = response.data;
				if (success){
					commit("RESET_ALL", null, { root: true });
					// Clear persisted state
					localStorage.clear();
					localStorage.removeItem('store_dt');
					cookies.set("token", "")
					return { success, message }
				}
				
				commitError(commit, null)
			})
			.catch(e=>commitError(commit, e.response?.data || e.message))
			.finally(() => {
				stopLoadingAndResolve(commit);
			});
		},

		getSelf({ commit }){
			//notify UI we are loading
			commit(setIsLoading, true);

			return axios.get(AUTH_URL.self)
			.then(response=>{
				// Correctly extract data
				const { success, data:{user} } = response.data;// Extract token & user details
				//if request was successful
				if(success){
					//save to store first and then set in state
					commit('setSelf', user);
					return user;
				}
				
			})
			.catch((e) => {
				errorResponse(commit, e)
			})
			.finally(() => {
				stopLoadingAndResolve(commit);
			});

		},
		generatePasswordResetOTP({ commit }, payload){
            commit(setIsLoading, true);
            return axios.post(AUTH_URL.generate_password_reset_otp, payload)            
            .then((resp)=>{
				const { message, success } = resp.data;
				if (success){
					commit("resetPasswordEmail", payload.email)
					return { message }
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
		
		resetPassword({ commit }, payload){
            commit(setIsLoading, true);
            return axios.post(AUTH_URL.reset_password, payload)            
            .then((resp)=>{
				const { message, success } = resp.data;
				if (success){
					return { message }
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
    },
};