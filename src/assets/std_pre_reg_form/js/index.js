document.addEventListener("DOMContentLoaded", function () {
	const addFieldBtn = document.getElementById("addField");
	const dynamicFields = document.getElementById("dynamicFields");

	addFieldBtn.addEventListener("click", function() {
		const newField = document.createElement("div");
		newField.classList.add("input-group", "mb-2");
		newField.innerHTML = `
			<input type="text" name="childName[]" class="form-control" placeholder="Enter child's name and DOB">
			<button type="button" class="btn btn-danger btn-sm school-remove-btn">Remove</button>
		`;
		dynamicFields.appendChild(newField);

		newField.querySelector(".remove-btn").addEventListener("click", function() {
			newField.remove();
		});
	});


	const addPostSchoolFieldBtn = document.getElementById("addMore");
	const schoolDynamicFields = document.getElementById("schoolDynamicFields");
	const _form = document.getElementById("qualificationForm");
	const tableBody = document.getElementById("qualificationsTable").querySelector("tbody");

	// Function to attach remove event to a button
	function attachRemoveEvent(btn, container) {
		btn.addEventListener("click", function() {
			if(document.querySelectorAll(".qualification-entry").length > 1) {
				container.remove();
			} else {
				alert("At least one qualification entry is required.");
			}
		});
	}

	// Add more fields dynamically
	addPostSchoolFieldBtn.addEventListener("click", function() {
		const newEntry = document.createElement("div");
		newEntry.classList.add("qualification-entry", "row", "g-2", "align-items-end", "mb-3");
		newEntry.innerHTML = `
			<div class="col-md-3">
				<input type="text" name="institution[]" class="form-control" placeholder="e.g., University of XYZ" required>
				<div class="invalid-feedback">Please enter the institution name.</div>
			</div>
			<div class="col-md-3">
				<input type="text" name="yearsAttended[]" class="form-control" placeholder="e.g., 2015-2019" required>
				<div class="invalid-feedback">Please enter the years attended.</div>
			</div>
			<div class="col-md-2">
				<input type="text" name="yearGraduation[]" class="form-control" placeholder="e.g., 2019" required>
				<div class="invalid-feedback">Please enter the graduation year.</div>
			</div>
			<div class="col-md-3">
				<input type="text" name="degreeClassification[]" class="form-control" placeholder="e.g., First Class" required>
				<div class="invalid-feedback">Please enter the degree and classification.</div>
			</div>
			<div class="col-md-1">
				<button type="button" class="btn btn-danger school-remove-btn">Remove</button>
			</div>
		`;
		schoolDynamicFields.appendChild(newEntry);

		// Attach remove event to the new remove button
		attachRemoveEvent(newEntry.querySelector(".school-remove-btn"), newEntry);
	});

	// Attach remove event to the initial remove button (if any)
	document.querySelectorAll(".school-remove-btn").forEach(function(btn) {
		btn.addEventListener("click", function() {
			if(document.querySelectorAll(".qualification-entry").length > 1) {
				this.closest(".qualification-entry").remove();
			} else {
				alert("At least one qualification entry is required.");
			}
		});
	});

	console.log(_form)

	// Form validation using Bootstrap's validation classes
	_form.addEventListener("submit", function(event) {
		console.log('hi');
		if (!form.checkValidity()) {
			event.preventDefault();
			event.stopPropagation();
		} else {
			console.log('hi');
			event.preventDefault();
			// Clear the table before adding new data
			tableBody.innerHTML = "";
			// For each qualification entry, append a new row to the table
			document.querySelectorAll(".qualification-entry").forEach(function(entry) {
				const institution = entry.querySelector("input[name='institution[]']").value;
				const yearsAttended = entry.querySelector("input[name='yearsAttended[]']").value;
				const yearGraduation = entry.querySelector("input[name='yearGraduation[]']").value;
				const degreeClassification = entry.querySelector("input[name='degreeClassification[]']").value;
				const row = `
					<tr>
						<td>${institution}</td>
						<td>${yearsAttended}</td>
						<td>${yearGraduation}</td>
						<td>${degreeClassification}</td>
					</tr>
				`;
				tableBody.innerHTML += row;
			});
		}
		_form.classList.add("was-validated");
	});
});