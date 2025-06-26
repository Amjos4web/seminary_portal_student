import { commitError } from "@/store/modules/app"
import { computed } from 'vue'

export const turnArrayToObject = (list)=>{
	const store = {}
	let curItem = null
	for(let i = 0; i < list.length; i++){
			curItem = list[i]
			store[curItem.id] = curItem
	}//end for loop
	return store
}//end function turnA

export const isQueryEmpty = (obj) => {
	// Check if at least one value is truthy (not empty)
	return Object.values(obj).every(val => val === '' || val === null || val === undefined);
};
export const isQueryValid = (obj) => {
	// Convert to plain object in case it's reactive
	const rawObj = obj;
	// Check that every property is a non-empty string (or a truthy value for non-strings)
	return Object.values(rawObj).every(val => {
		if (typeof val === 'string') {
		return val.trim().length > 0;
		}
		return Boolean(val);
	});
};

export function debug(label="label", ...args){
	console.group(label)
	args.forEach(a=>console.log(a))
	console.groupEnd()
}

export function getError(code=500, msg="Internal server error, try again later.", errors=null){
	const error = new Error(msg);
	error.errors = errors;
	error.code = code;
	return error;
}

/**
 * 
 * @param {Error} e 
 */
export function getErrorFromResponse(e=null){
	if(!e) return getError();

	if(e.response && e.response.data){
			return getError(e.response.status, e.response.data.msg, e.response.data.errors);
	}
	e.code = 500;
	return e;
}
export function setStore(oldStore, newStoreData){
  return {...oldStore, ...newStoreData};
}

/**
 * 
 * @param {ID[]} arrayOfID 
 * @returns {ID[]}
 */
export function makeStoreIDUnique(arrayOfID){
    
	const store = {};

	for(let i = 0; i < arrayOfID.length; i++){
			store[arrayOfID[i]] = true;
	}
    
  return Object.keys(store);
}

/**
 * 
 * @param {ID[]} arrayOfID 
 * @param {ID} id 
 * @returns {boolean}
 */
export function inStore(arrayOfID, id){
	//if value is not number or string, throw 
	if(!(isString(id) || isNumber(id))){
			throw new Error("id must be of type 'string' or 'number' but found '" + typeof(id) + " '");
	}
	if(!Array.isArray(arrayOfID)){
			throw new Error("arrayOfID must be an 'array' but found '" + typeof(arrayOfID) + " '");
	}
	id = id.toString();
	return arrayOfID.indexOf(id) > -1
}

export function isString(val){
  return Object.prototype.toString.call(val) === "[object String]";
}

export function isNumber(val){
  return Object.prototype.toString.call(val) === "[object Number]";
}

export function isObject(val){
  return Object.prototype.toString.call(val) === "[object Object]";
}

export function errorResponse(commit, error){
	const errorData = error.response?.data;
	
	// Normalize the error to an object
	const normalizedError =
		typeof errorData === 'object'
			? errorData
			: { message: errorData || error.message };

	commitError(commit, normalizedError);
	throw error;
}

export const appName = "NBTS Portal"


export const statesOfOrigin = [
  { id: 1, name: "Abia" },
  { id: 2, name: "Adamawa" },
  { id: 3, name: "Akwa Ibom" },
  { id: 4, name: "Anambra" },
  { id: 5, name: "Bauchi" },
  { id: 6, name: "Bayelsa" },
  { id: 7, name: "Benue" },
  { id: 8, name: "Borno" },
  { id: 9, name: "Cross River" },
  { id: 10, name: "Delta" },
  { id: 11, name: "Ebonyi" },
  { id: 12, name: "Edo" },
  { id: 13, name: "Ekiti" },
  { id: 14, name: "Enugu" },
  { id: 15, name: "Gombe" },
  { id: 16, name: "Imo" },
  { id: 17, name: "Jigawa" },
  { id: 18, name: "Kaduna" },
  { id: 19, name: "Kano" },
  { id: 20, name: "Katsina" },
  { id: 21, name: "Kebbi" },
  { id: 22, name: "Kogi" },
  { id: 23, name: "Kwara" },
  { id: 24, name: "Lagos" },
  { id: 25, name: "Nasarawa" },
  { id: 26, name: "Niger" },
  { id: 27, name: "Ogun" },
  { id: 28, name: "Ondo" },
  { id: 29, name: "Osun" },
  { id: 30, name: "Oyo" },
  { id: 31, name: "Plateau" },
  { id: 32, name: "Rivers" },
  { id: 33, name: "Sokoto" },
  { id: 34, name: "Taraba" },
  { id: 35, name: "Yobe" },
  { id: 36, name: "Zamfara" },
  { id: 37, name: "FCT - Abuja" }
]

export const countries = [
  { id: 1, name: "Afghanistan" },
  { id: 2, name: "Albania" },
  { id: 3, name: "Algeria" },
  { id: 4, name: "American Samoa" },
  { id: 5, name: "Andorra" },
  { id: 6, name: "Angola" },
  { id: 7, name: "Anguilla" },
  { id: 8, name: "Antarctica" },
  { id: 9, name: "Antigua and Barbuda" },
  { id: 10, name: "Argentina" },
  { id: 11, name: "Armenia" },
  { id: 12, name: "Aruba" },
  { id: 13, name: "Australia" },
  { id: 14, name: "Austria" },
  { id: 15, name: "Azerbaijan" },
  { id: 16, name: "Bahamas" },
  { id: 17, name: "Bahrain" },
  { id: 18, name: "Bangladesh" },
  { id: 19, name: "Barbados" },
  { id: 20, name: "Belarus" },
  { id: 21, name: "Belgium" },
  { id: 22, name: "Belize" },
  { id: 23, name: "Benin" },
  { id: 24, name: "Bermuda" },
  { id: 25, name: "Bhutan" },
  { id: 26, name: "Bolivia, Plurinational State of" },
  { id: 27, name: "Bonaire, Sint Eustatius and Saba" },
  { id: 28, name: "Bosnia and Herzegovina" },
  { id: 29, name: "Botswana" },
  { id: 30, name: "Bouvet Island" },
  { id: 31, name: "Brazil" },
  { id: 32, name: "British Indian Ocean Territory" },
  { id: 33, name: "Brunei Darussalam" },
  { id: 34, name: "Bulgaria" },
  { id: 35, name: "Burkina Faso" },
  { id: 36, name: "Burundi" },
  { id: 37, name: "Cabo Verde" },
  { id: 38, name: "Cambodia" },
  { id: 39, name: "Cameroon" },
  { id: 40, name: "Canada" },
  { id: 41, name: "Cayman Islands" },
  { id: 42, name: "Central African Republic" },
  { id: 43, name: "Chad" },
  { id: 44, name: "Chile" },
  { id: 45, name: "China" },
  { id: 46, name: "Christmas Island" },
  { id: 47, name: "Cocos (Keeling) Islands" },
  { id: 48, name: "Colombia" },
  { id: 49, name: "Comoros" },
  { id: 50, name: "Congo" },
  { id: 51, name: "Congo, The Democratic Republic of the" },
  { id: 52, name: "Cook Islands" },
  { id: 53, name: "Costa Rica" },
  { id: 54, name: "Croatia" },
  { id: 55, name: "Cuba" },
  { id: 56, name: "Curaçao" },
  { id: 57, name: "Cyprus" },
  { id: 58, name: "Czechia" },
  { id: 59, name: "Côte d'Ivoire" },
  { id: 60, name: "Denmark" },
  { id: 61, name: "Djibouti" },
  { id: 62, name: "Dominica" },
  { id: 63, name: "Dominican Republic" },
  { id: 64, name: "Ecuador" },
  { id: 65, name: "Egypt" },
  { id: 66, name: "El Salvador" },
  { id: 67, name: "Equatorial Guinea" },
  { id: 68, name: "Eritrea" },
  { id: 69, name: "Estonia" },
  { id: 70, name: "Eswatini" },
  { id: 71, name: "Ethiopia" },
  { id: 72, name: "Falkland Islands (Malvinas)" },
  { id: 73, name: "Faroe Islands" },
  { id: 74, name: "Fiji" },
  { id: 75, name: "Finland" },
  { id: 76, name: "France" },
  { id: 77, name: "French Guiana" },
  { id: 78, name: "French Polynesia" },
  { id: 79, name: "French Southern Territories" },
  { id: 80, name: "Gabon" },
  { id: 81, name: "Gambia" },
  { id: 82, name: "Georgia" },
  { id: 83, name: "Germany" },
  { id: 84, name: "Ghana" },
  { id: 85, name: "Gibraltar" },
  { id: 86, name: "Greece" },
  { id: 87, name: "Greenland" },
  { id: 88, name: "Grenada" },
  { id: 89, name: "Guadeloupe" },
  { id: 90, name: "Guam" },
  { id: 91, name: "Guatemala" },
  { id: 92, name: "Guernsey" },
  { id: 93, name: "Guinea" },
  { id: 94, name: "Guinea-Bissau" },
  { id: 95, name: "Guyana" },
  { id: 96, name: "Haiti" },
  { id: 97, name: "Heard Island and McDonald Islands" },
  { id: 98, name: "Holy See (Vatican City State)" },
  { id: 99, name: "Honduras" },
  { id: 100, name: "Hong Kong" },
  { id: 101, name: "Hungary" },
  { id: 102, name: "Iceland" },
  { id: 103, name: "India" },
  { id: 104, name: "Indonesia" },
  { id: 105, name: "Iran, Islamic Republic of" },
  { id: 106, name: "Iraq" },
  { id: 107, name: "Ireland" },
  { id: 108, name: "Isle of Man" },
  { id: 109, name: "Israel" },
  { id: 110, name: "Italy" },
  { id: 111, name: "Jamaica" },
  { id: 112, name: "Japan" },
  { id: 113, name: "Jersey" },
  { id: 114, name: "Jordan" },
  { id: 115, name: "Kazakhstan" },
  { id: 116, name: "Kenya" },
  { id: 117, name: "Kiribati" },
  { id: 118, name: "Korea, Democratic People's Republic of" },
  { id: 119, name: "Korea, Republic of" },
  { id: 120, name: "Kuwait" },
  { id: 121, name: "Kyrgyzstan" },
  { id: 122, name: "Lao People's Democratic Republic" },
  { id: 123, name: "Latvia" },
  { id: 124, name: "Lebanon" },
  { id: 125, name: "Lesotho" },
  { id: 126, name: "Liberia" },
  { id: 127, name: "Libya" },
  { id: 128, name: "Liechtenstein" },
  { id: 129, name: "Lithuania" },
  { id: 130, name: "Luxembourg" },
  { id: 131, name: "Macao" },
  { id: 132, name: "Madagascar" },
  { id: 133, name: "Malawi" },
  { id: 134, name: "Malaysia" },
  { id: 135, name: "Maldives" },
  { id: 136, name: "Mali" },
  { id: 137, name: "Malta" },
  { id: 138, name: "Marshall Islands" },
  { id: 139, name: "Martinique" },
  { id: 140, name: "Mauritania" },
  { id: 141, name: "Mauritius" },
  { id: 142, name: "Mayotte" },
  { id: 143, name: "Mexico" },
  { id: 144, name: "Micronesia, Federated States of" },
  { id: 145, name: "Moldova, Republic of" },
  { id: 146, name: "Monaco" },
  { id: 147, name: "Mongolia" },
  { id: 148, name: "Montenegro" },
  { id: 149, name: "Montserrat" },
  { id: 150, name: "Morocco" },
  { id: 151, name: "Mozambique" },
  { id: 152, name: "Myanmar" },
  { id: 153, name: "Namibia" },
  { id: 154, name: "Nauru" },
  { id: 155, name: "Nepal" },
  { id: 156, name: "Netherlands" },
  { id: 157, name: "New Caledonia" },
  { id: 158, name: "New Zealand" },
  { id: 159, name: "Nicaragua" },
  { id: 160, name: "Niger" },
  { id: 161, name: "Nigeria" },
  { id: 162, name: "Niue" },
  { id: 163, name: "Norfolk Island" },
  { id: 164, name: "North Macedonia" },
  { id: 165, name: "Northern Mariana Islands" },
  { id: 166, name: "Norway" },
  { id: 167, name: "Oman" },
  { id: 168, name: "Pakistan" },
  { id: 169, name: "Palau" },
  { id: 170, name: "Palestine, State of" },
  { id: 171, name: "Panama" },
  { id: 172, name: "Papua New Guinea" },
  { id: 173, name: "Paraguay" },
  { id: 174, name: "Peru" },
  { id: 175, name: "Philippines" },
  { id: 176, name: "Pitcairn" },
  { id: 177, name: "Poland" },
  { id: 178, name: "Portugal" },
  { id: 179, name: "Puerto Rico" },
  { id: 180, name: "Qatar" },
  { id: 181, name: "Romania" },
  { id: 182, name: "Russian Federation" },
  { id: 183, name: "Rwanda" },
  { id: 184, name: "Réunion" },
  { id: 185, name: "Saint Barthélemy" },
  { id: 186, name: "Saint Helena, Ascension and Tristan da Cunha" },
  { id: 187, name: "Saint Kitts and Nevis" },
  { id: 188, name: "Saint Lucia" },
  { id: 189, name: "Saint Martin (French part)" },
  { id: 190, name: "Saint Pierre and Miquelon" },
  { id: 191, name: "Saint Vincent and the Grenadines" },
  { id: 192, name: "Samoa" },
  { id: 193, name: "San Marino" },
  { id: 194, name: "Sao Tome and Principe" },
  { id: 195, name: "Saudi Arabia" },
  { id: 196, name: "Senegal" },
  { id: 197, name: "Serbia" },
  { id: 198, name: "Seychelles" },
  { id: 199, name: "Sierra Leone" },
  { id: 200, name: "Singapore" },
  { id: 201, name: "Sint Maarten (Dutch part)" },
  { id: 202, name: "Slovakia" },
  { id: 203, name: "Slovenia" },
  { id: 204, name: "Solomon Islands" },
  { id: 205, name: "Somalia" },
  { id: 206, name: "South Africa" },
  { id: 207, name: "South Georgia and the South Sandwich Islands" },
  { id: 208, name: "South Sudan" },
  { id: 209, name: "Spain" },
  { id: 210, name: "Sri Lanka" },
  { id: 211, name: "Sudan" },
  { id: 212, name: "Suriname" },
  { id: 213, name: "Svalbard and Jan Mayen" },
  { id: 214, name: "Sweden" },
  { id: 215, name: "Switzerland" },
  { id: 216, name: "Syrian Arab Republic" },
  { id: 217, name: "Taiwan, Province of China" },
  { id: 218, name: "Tajikistan" },
  { id: 219, name: "Tanzania, United Republic of" },
  { id: 220, name: "Thailand" },
  { id: 221, name: "Timor-Leste" },
  { id: 222, name: "Togo" },
  { id: 223, name: "Tokelau" },
  { id: 224, name: "Tonga" },
  { id: 225, name: "Trinidad and Tobago" },
  { id: 226, name: "Tunisia" },
  { id: 227, name: "Turkey" },
  { id: 228, name: "Turkmenistan" },
  { id: 229, name: "Turks and Caicos Islands" },
  { id: 230, name: "Tuvalu" },
  { id: 231, name: "Uganda" },
  { id: 232, name: "Ukraine" },
  { id: 233, name: "United Arab Emirates" },
  { id: 234, name: "United Kingdom" },
  { id: 235, name: "United States" },
  { id: 236, name: "United States Minor Outlying Islands" },
  { id: 237, name: "Uruguay" },
  { id: 238, name: "Uzbekistan" },
  { id: 239, name: "Vanuatu" },
  { id: 240, name: "Venezuela, Bolivarian Republic of" },
  { id: 241, name: "Viet Nam" },
  { id: 242, name: "Virgin Islands, British" },
  { id: 243, name: "Virgin Islands, U.S." },
  { id: 244, name: "Wallis and Futuna" },
  { id: 245, name: "Western Sahara" },
  { id: 246, name: "Yemen" },
  { id: 247, name: "Zambia" },
  { id: 248, name: "Zimbabwe" },
  { id: 249, name: "Åland Islands" },
];

export const getSubject = async (store, subjects) => {
	try {
		const response = await store.dispatch("app/profile_update/getSubject")
		if (response && response.data){
			subjects.value = response.data
		} else {
			subjects.value = []
		}
	} catch (error) {
    console.log(error)
    store.commit("app/setError", error);
		subjects.value = [];
	}
}

export const getGrade = async (store, grades) => {
	try {
		const response = await store.dispatch("app/profile_update/getGrade")
		if (response && response.data){
			grades.value = response.data
		} else {
			grades.value = []
		}
	} catch (error) {
    store.commit("app/setError", error);
		grades.value = [];
	}
}

export const getExamType = async (store, examTypes) => {
	try {
		const response = await store.dispatch("app/profile_update/getExamType")
		if (response && response.data){
			examTypes.value = response.data
		} else {
			examTypes.value = []
		}
	} catch (error) {
    store.commit("app/setError", error);
		examTypes.value = [];
	}
}

export const getProgramOfStudy = async (store, programs, admission_id) => {
	try {
		const response = await store.dispatch("app/profile_update/getProgramOfStudy", admission_id)
		if (response && response.data){
			programs.value = response.data
		} else {
			programs.value = []
		}
	} catch (error) {
    store.commit("app/setError", error);
		programs.value = [];
	}
}

export const getSessionList = () => {
	const currentYear = new Date().getFullYear();

	return computed(() => {
		const yearList = [];
		for (let i = currentYear; i >= currentYear - 40; i--) {
			yearList.push(`${i}`);
		}
		return yearList;
	});
};

export const getStudentData = async (store) => {
	try {
		const response = await store.dispatch("app/dashboard/getStudentData")
		if (response){
			return response
		} 
	} catch (error) {
    store.commit("app/setError", error);
	}
}

export function formatCurrency(amount) {
  return new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 2
  }).format(amount);
}

function getOrdinalSuffix(day) {
  if (day > 3 && day < 21) return 'th';
  switch (day % 10) {
    case 1: return 'st';
    case 2: return 'nd';
    case 3: return 'rd';
    default: return 'th';
  }
}

export function formatDate(dateStr) {
  const date = new Date(dateStr);
  const day = date.getDate();
  const dayWithSuffix = day + getOrdinalSuffix(day);
  return `${date.toLocaleString('en-US', { month: 'long' })}, ${dayWithSuffix} ${date.getFullYear()}`;
}

export function getStatusClass(status) {
	if (!status) return 'bg-secondary';

  switch (status.toLowerCase()) {
    case 'success':
      return 'bg-success';
    case 'pending':
      return 'bg-warning text-dark';
    case 'failed':
      return 'bg-danger';
    default:
      return 'bg-secondary';
  }
}

