import axios from "axios";
import NProgress from 'nprogress'
import { useCookies } from "vue3-cookies";
import { isNumber, isObject, isString } from "../../utility/index"
import { baseURL } from "@/utility/config";


const { cookies } = useCookies();

export const AUTH_URL = {
    login: "/student/login",
    logout: "/logout",
    self: "/student/self",
    change_psd: "/change-password",
    generate_password_reset_otp: "/generate-reset-password-otp",
    reset_password: "/reset-password"
}

export const ADMISSION_FORM_URL = {
    get_admission_form: "/admission/curent-available",
    check_account_admission: "/student/check-account-admission",
    save_pre_registration: "/student/create-account",
    verify_email: "/student/verify-email",
    generate_email_verify_otp: "/student/generate-email-verify-otp",
    initiate_payment: "/student/payment/application-form",
    verify_payment: "/payments/verify",
    generate_application_number: "/student"
}

export const PAYMENT_URL = {
    initiate_payment: "/student/payment/application-form",
    verify_payment: "/payments/verify",
    payment_list: "/student/payment/list"
}

export const PROFILE_DATA_UPDATE_URL = {
    update_bio_data: "student/application-form",
    update_christian_experience: "student/application-form",
    update_marital_status: "student/application-form",
    update_post_secondary_qualification: "student/application-form",
    update_ministerial_training: "student/application-form",
    update_for_baptist: "student/application-form",
    update_for_non_baptist: "student/application-form",
    update_financial_support: "student/application-form",
    update_entrance_exam_center: "student/application-form",
    update_pledge_by_applicant: "student/application-form",
    update_education_qualification: "student/application-form",
    upload_document: "student",
    upload_passport: "student",
    delete_document: "student",
    final_submit: "student/application-form",
}

export const STUDENT_DASHBOARD_URL = {
    get_data: '/student/get-data',
    fetch_document: "/student/document-upload/get-list",
    serve_uploaded_document: "/student/document-upload"
}

export const O_LEVEL_SUBJECT_URL = {
    get : "/o-level-subjects",
}

export const O_LEVEL_GRADE_URL = {
    get : "/o-level-grades",
}

export const EXAM_TYPE_URL = {
    get : "/exam-types",
}

export const ADMISSION_DEPARTMENT_URL = {
    get : "/student",
}


const api = axios.create({
    baseURL,
    timeout:20000, 
    withCredentials:false,
})

api.interceptors.request.use(function(config) {
  if (config.url === AUTH_URL.login) return config;

  const authorizationToken = cookies.get("token");
  if (authorizationToken) {
    config.headers.Authorization = `Bearer ${authorizationToken}`;
  }

  config.headers['Cache-Control'] = 'no-cache';

  const isFormDataUpload = /\/student\/\d+\/document-upload$/.test(config.url);

  if (isFormDataUpload) {
    // Don't set Content-Type; let browser handle it
    delete config.headers["Content-Type"];
  }

  // config.headers["Content-Type"] = "application/json";

  NProgress.start();
  return config;
}, function(error) {
  NProgress.done();
  return Promise.reject(error);
});



export function setupInterceptors(store, router) {
    api.interceptors.response.use(
      function (response) {
        NProgress.done();
        return response;
      },
      function (error) {
        NProgress.done();
  
        if (error.response && error.response.status === 401) {
            console.warn("Unauthorized: Token expired or invalid");

            // Clear user session and remove token
            cookies.remove("token");
            localStorage.clear()
           
            store.commit("app/auth/setSelf", null);
            const err = new Error("Session expired");
            store.commit("app/setError", err);
            router.push("/login");
         }
    
        return Promise.reject(error);
      }
    );
  }


export default api;

const isValid = (val)=>(isString(val) || isNumber(val));

//filter[name]=ola&filter[society_id]=10
export const turnObjectToQueryString = function(keyValues = {}, title=null){
    //store parsed query string
    const store = [];
    //store object value
    let val = null;

    //loop thru key value pair 
    for(let key in keyValues){
        //store current value
        val = keyValues[key];
        //if val is not null
        if(val){
            //if its object
            if(isObject(val) && (key === "filter" || key === "order")){
                //call recursively
                store.push(turnObjectToQueryString(val, key));
            }//end if
            else if(title && isValid(val)){
                //if title
                store.push(`${title}[${key}]=${encodeURIComponent(val)}`)
            }
            else if(isValid(val)){
                store.push(`${key}=${encodeURIComponent(val)}`);
            }//end else
        }//end if(val)
    }//end for loop
    return store.join("&");
}//end export