import {setIsLoading, setError, auth } from "../constants";
import axios, { ADMISSION_FORM_URL, PAYMENT_URL } from "../api";
import { stopLoadingAndResolve } from "./app"
import { useCookies } from "vue3-cookies";
import { errorResponse } from "@/utility";
const { cookies } = useCookies();

const getDefaultState = () =>({
    isLoading: false,
    error: null,
    paymentReference: null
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
        paymentReference:(state)=>state.paymentReference,
    },
    mutations:{
        [setIsLoading]:(state, loadingState)=>(state.isLoading = loadingState),
        [setError]:(state, error)=>(state.error = error),
        setPaymentReference:(state, reference)=>(state.paymentReference=reference),
    },

    actions:{
      fetchPayment({ commit } ) {
            // Notify UI we are loading
            commit(setIsLoading, true);

            return axios.get(`${PAYMENT_URL.payment_list}`)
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
       formPaymentInitiate({ commit }, admission_id) {
        commit(setIsLoading, true);

        return axios
            .get(`${PAYMENT_URL.initiate_payment}/${admission_id}/initiate`)
            .then((resp) => {
                const { success, message, data } = resp.data;
                const payment = data?.payment || null;
                const checkout = data?.checkout || null;

                if (success) {
                    if (payment) {
                        commit("setPaymentReference", payment.reference);
                        return { payment, checkout, message };
                    } else {
                        // Payment already successful, or no further action needed
                        return { payment: null, checkout: null, message };
                    }
                }
            })
            .catch((e) => {
                errorResponse(commit, e);
            })
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

        generateAppNo({ commit }, admission_id) {
        commit(setIsLoading, true);

        return axios
            .get(`${ADMISSION_FORM_URL.generate_application_number}/${admission_id}/application-number`)
            .then((resp) => {
                const { success, data } = resp.data;
               
                if (success) {
                    return { success, data}
                }
            })
            .catch((e) => {
                errorResponse(commit, e);
            })
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },


        verifyPayment({ commit, rootGetters }, reference) {
        commit(setIsLoading, true);

        return axios
            .get(`${PAYMENT_URL.verify_payment}/${reference}`)
            .then((resp) => {
            const { success, message, data } = resp.data;

            if (success) {
                // Fallback structure if admissionData is missing
                const defaultAdmissionData = {
                has_paid: true,
                // Add other default fields if needed
                };

                const currentAdmissionData = rootGetters["app/auth/admissionData"] || {};
                const updatedAdmissionData = {
                ...defaultAdmissionData,
                ...currentAdmissionData,
                has_paid: true, // Ensure has_paid is updated
                };

                commit("app/auth/setAdmissionData", updatedAdmissionData, { root: true });
            }

            return { message, data, success };
            })
            .catch((e) => {
            errorResponse(commit, e);
            return { success: false, message: "Verification failed", data: null };
            })
            .finally(() => {
            stopLoadingAndResolve(commit);
            });
        },


        verifySinglePayment( { commit }, reference){
            commit(setIsLoading, true);
            return axios.get(`${PAYMENT_URL.verify_payment}/${reference}`)            
            .then((resp)=>{
                const { success, message, data } = resp.data;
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
        }
    }
}