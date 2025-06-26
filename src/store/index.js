import { createStore } from 'vuex'
import app from "./modules/app"
import createPersistedState from 'vuex-persistedstate'

export default createStore({
	modules: {
		app
	},
	plugins: [createPersistedState({
		key: 'store_dt',
		paths: [
			'app.auth.self',
			'app.admission_form.self',
			'app.auth.resetPasswordEmail',
			'app.admission_form.selectedFormId',
			'app.auth.selectedFormId',
			'app.auth.studentAppNo',
			'app.auth.admissionData',
			'app.admission_form.registrationEmail',
			'app.payment.paymentReference',
			'app.dashboard.studentData'
		]  
	})],
	  mutations: {
    RESET_ALL(state) {
			Object.keys(state).forEach(moduleName => {
				const moduleState = state[moduleName];
				if (moduleState && moduleState.__initialState) {
					const newState = moduleState.__initialState();
					// Overwrite the reactive state properties
					Object.keys(newState).forEach(key => {
						moduleState[key] = newState[key];
					});
				}
			});
		}
  }
})