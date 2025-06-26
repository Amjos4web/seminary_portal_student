import { createRouter, createWebHistory } from "vue-router"
import { useStore } from "vuex";
import { useCookies } from "vue3-cookies";
const { cookies } = useCookies();

import HomePage from "@/components/views/HomePage.vue";
import LoginPage from "@/components/views/std_portal/auth/Login.vue";
import GeneratePasswordResetPin from "@/components/views/std_portal/auth/GeneratePasswordResetPin.vue";
import ResetPassword from "@/components/views/std_portal/auth/ResetPassword.vue";
import RegistrationStartPage from "@/components/views/std_pre_reg_form/Index.vue";
import EmailVerificationPage from "@/components/views/std_pre_reg_form/VerifyEmail.vue";
import Registration from "@/components/views/std_pre_reg_form/Registration.vue";
import FormPaymentInitial from "@/components/views/std_portal/payment/FormPaymentInitial.vue";
import PaymentResponsePage from "@/components/views/std_portal/payment/PaymentResponse.vue"
import StudentPortalLayout from "@/layouts/StudentPortalLayout.vue";
import StudentDashboard from "@/components/views/std_portal/dashboard/Index.vue"
import ProfileUpdate from "@/components/views/std_portal/dashboard/ProfileUpdate.vue";
import ProfileView from "@/components/views/std_portal/dashboard/ProfileView.vue";
import PaymentHistory from "@/components/views/std_portal/dashboard/PaymentHistory.vue";
import AdmissionStatus from "@/components/views/std_portal/dashboard/AdmissionStatus.vue";
import NotFound from "@/components/views/NotFound.vue";

const routes = [

	{ 
		path: "/", 
		component: HomePage,
		name: "HomePage",
		meta: {
			requiresAuth: false
		}
	},



    { 
		path: "/login", 
		component: LoginPage,
		name: "Login",
		meta: {
			requiresAuth: false
		}
	},

	{
		path: '/logout',
		name: 'logout',
		meta: {
			requiresAuth: true
		},
	},

  { 
		path: "/password/reset/generate/pin", 
		component: GeneratePasswordResetPin,
		name: "GeneratePasswordResetPin",
		meta: {
			requiresAuth: false
		}
	},

  { 
		path: "/reset/password", 
		component: ResetPassword,
		name: "ResetPassword",
		meta: {
			requiresAuth: false
		}
	},


	{
		path: "/registration/start",
		component: RegistrationStartPage,
		name: "RegistrationStartPage",
		meta: {
				requiresAuth: false
		}
	},
	{
        path: "/application/registration",
        component: Registration,
        name: "Registration",
        meta: {
            requiresAuth: false
        }
    },

	{
        path: "/verify/email",
        component: EmailVerificationPage,
        name: "EmailVerification",
        meta: {
            requiresAuth: false
        }
    },

	{
        path: "/student/payment/application-form/initiate",
        component: FormPaymentInitial,
        name: "FormPaymentInitial",
        meta: {
            requiresAuth: true
        }
    },

	{
        path: "/student/payment/application-form/response",
        component: PaymentResponsePage,
        name: "PaymentResponsePage",
        meta: {
            requiresAuth: true
        }
    },

	{
		path: '/student',
		component: StudentPortalLayout,
		children: [
		{ 
			path: '/application/dashboard', 
			name: 'StudentDashboard', 
			component: StudentDashboard,
			meta: {
				requiresAuth: true
			}
		},

		{ 
			path: '/application/registration/complete', 
			name: 'ProfileUpdate', 
			component: ProfileUpdate,
			meta: {
				requiresAuth: true
			}
		},

		{ 
			path: '/application/profile', 
			name: 'ProfileView', 
			component: ProfileView,
			meta: {
				requiresAuth: true
			}
		},

		{ 
			path: '/application/payment/history', 
			name: 'PaymentHistory', 
			component: PaymentHistory,
			meta: {
				requiresAuth: true
			}
		},
		{ 
			path: '/application/admission', 
			name: 'AdmissionStatus', 
			component: AdmissionStatus,
			meta: {
				requiresAuth: true
			}
		},
		
		]
	},

	{ path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound } // catch-all
];
  
const router = createRouter({
	history: createWebHistory(),
	routes,
	scrollBehavior(to, from, savedPosition){
		if (to.hash) {
      return {
        el: to.hash,
        behavior: 'smooth',
				top: 80
      }
    }
    return { top: 0 }
	}
});

// Global Navigation Guard
router.beforeEach((to, from, next) => {
	// We can use the store directly if imported; alternatively, create a temporary store instance.
	// Here, we'll use a workaround since we don't have direct access to useStore() outside setup:
	const store = useStore()

	store.commit("app/setError", null);
	// Check if user is logged in via the namespaced getter
	const isLoggedIn = store.getters['app/auth/isLoggedIn'] ? store.getters['app/auth/isLoggedIn'] : store.getters['app/admission_form/isLoggedIn']

	// Retrieve token details from cookies (assuming you stored them on login)
  const authorizationToken = cookies.get("token"); // Retrieve stored auth data

	// If the user is logged in and the target route is login,
	// then redirect them to the route they came from or a default route.
	if (isLoggedIn && authorizationToken) {
		if(to.name === 'Login'){
			// If there's a route we came from (and it's not login), go back to that route.
			if (from && from.name && from.name !== 'Login') {
				next({ name: from.name });
			} else {
				// Otherwise, redirect to a default route, e.g., Dashboard
				next({ name: 'StudentDashboard' });
			}
			return
		}
	} else {
		//client is yet to login
		//if path require authentication
		if(to.meta.requiresAuth){
			
			next({name:"Login"})
			
			return
		}//end if
	}//end else
	next()
});

export default router;