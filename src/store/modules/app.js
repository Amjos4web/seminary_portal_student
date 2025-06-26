import auth from "./auth";
import admission_form from "./admission_form";
import profile_update from "./profile_update";
import dashboard from "./dashboard";
import payment from "./payment";

import { setError, setIsLoading, clearError, setSelf } from "../constants";
import { getErrorFromResponse } from "@/utility";

export function stopLoadingAndResolve(commit, data){
    //stop loading
    setTimeout(() => {
        commit(setIsLoading, false);
    });
    //if error occur return null to caller
    if(data instanceof Error){
        return null;
    }
    //set previous error to null
    commit(setError, null)
    //return data back to caller
    return data;
}

export function commitError(commit, e){
    window.scrollTo(0, 0)
    commit(setError, getErrorFromResponse(e));
    //I need to return this error back to caller, because in the 
    //last resolver, I need to check if e is an instace of error carry out
    //appropriate action base on this value
    return e;
}

export function handleNoIDError(commit, msg){
    commit(setError, new Error(msg));
    //return promise with null value, It has to be done like this cos
    //the caller of our action have the error set automtically for them
    //and they don't have to handle any promise rejection error
    return Promise.resolve(null);
}

export function resolveWithDataFromStore(commit, data){
    //set previous error to null
    commit(setError, null);
    //return data to caller
    return Promise.resolve(data);
}

export default {
    state:{
        isLoading:false,
        error:null,
        self: null,
    },
    mutations:{
        [setError]:(state, error)=>{
            state.error = error;
        },
        [setIsLoading]:(state, isLoading)=>(state.isLoading = isLoading),
        [clearError]:(state)=>{
            state.error = null
        },
        [setSelf]:(state, user)=>{
            state.self = user
        },
    },
    getters:{
        isLoading:(state)=>state.isLoading,
        error:(state)=>state.error,
        getSelf: (state) => state.self
    },
    actions:{
        clearError({ commit }) {
            commit("clearError");
        },
    },
    namespaced:true,
    modules:{
        auth,
        admission_form,
        profile_update,
        payment,
        dashboard
    },//end inner modules
}//end app