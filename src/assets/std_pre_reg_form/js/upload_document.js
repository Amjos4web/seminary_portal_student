$(function(){
    // Handle form submission
	document.getElementById('uploadForm').addEventListener('submit', function(event) {
		event.preventDefault(); // Prevent page reload

		console.log('hi')
		
		// Get form values
		const docName = document.getElementById('documentType').value;
		const fileInput = document.getElementById('documentFile');
		const fileName = fileInput.files.length > 0 ? fileInput.files[0].name : 'No file chosen';
		
		// For demonstration, we'll simulate the upload status as "Uploaded"
		const status = 'Uploaded';
		
		// Append a new row to the table
		const tableBody = document.querySelector('#documentsTable tbody');
		const newRow = document.createElement('tr');
		newRow.innerHTML = `<td>${docName} (${fileName})</td><td>${status}</td><td></td>`;
		tableBody.appendChild(newRow);
		
		// Reset the form
		this.reset();
	});
})