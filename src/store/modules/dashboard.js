import {setIsLoading, setError } from "../constants";
import axios, { STUDENT_DASHBOARD_URL } from "../api";
import { stopLoadingAndResolve } from "./app"
import { errorResponse } from "@/utility";

const getDefaultState = () =>({
    isLoading: false,
    error: null,
    studentData: null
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
        studentData:(state)=>state.studentData
    },
    mutations:{
        [setIsLoading]:(state, loadingState)=>(state.isLoading = loadingState),
        [setError]:(state, error)=>(state.error = error),
        setStudentData:(state, data)=>(state.studentData=data)
    },

    actions:{
        getStudentData({ commit } ) {
            // Notify UI we are loading
            commit(setIsLoading, true);

            return axios.get(STUDENT_DASHBOARD_URL.get_data)
            .then(resp => {
                const { success, data, message } = resp.data;
                if (success) {
                  commit('setStudentData', data);
                  return { data, message } ;
                }
            })
            .catch(e => {
                errorResponse(commit, e)
            })
            .finally(() => {
                stopLoadingAndResolve(commit);
            });
        },

         fetchDocument({ commit } ) {
            // Notify UI we are loading
            commit(setIsLoading, true);

            const url = `${STUDENT_DASHBOARD_URL.fetch_document}`
            return axios.get(url)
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

        async servePassportImage({ commit }, { uploaded_image_id }) {

            const url = `${STUDENT_DASHBOARD_URL.serve_uploaded_document}/${uploaded_image_id}/serve`;

            commit(setIsLoading, true); 

            try {
                const res = await axios.get(url, {
                    responseType: 'blob', // this is the key!
                });

                const blob = res.data; // blob is now here
                return blob;

            } catch (e) {
               errorResponse(e)
            } finally {
                commit(setIsLoading, false);
            }
		}
    }
}