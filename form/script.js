document.getElementById('appointmentForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Prevent form submission

    // Clear previous errors
    document.querySelectorAll('.error').forEach(el => el.textContent = '');

    let isValid = true;

    // Full Name validation
    const fullname = document.getElementById('fullname').value.trim();
    if (fullname === "") {
        document.getElementById('nameError').textContent = "Full Name is required.";
        isValid = false;
    }

    // Date validation
    const date = document.getElementById('date').value;
    if (date === "") {
        document.getElementById('dateError').textContent = "Date is required.";
        isValid = false;
    }

    // Contact number validation
    const contact = document.getElementById('contact').value.trim();
    const contactPattern = /^[0-9]{10,15}$/; // 10-15 digits
    if (!contactPattern.test(contact)) {
        document.getElementById('contactError').textContent = "Enter valid contact number (10-15 digits).";
        isValid = false;
    }

    // Address validation
    const address = document.getElementById('address').value.trim();
    if (address === "") {
        document.getElementById('addressError').textContent = "Address is required.";
        isValid = false;
    }

    // If all fields valid, display data
    if (isValid) {
        const outputDiv = document.getElementById('output');
        outputDiv.innerHTML = `<h3>Appointment Details:</h3>
                               <p><strong>Name:</strong> ${fullname}</p>
                               <p><strong>Date:</strong> ${date}</p>
                               <p><strong>Contact:</strong> ${contact}</p>
                               <p><strong>Address:</strong> ${address}</p>`;
        document.getElementById('appointmentForm').reset();
    }
});
